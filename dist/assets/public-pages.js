const noticeIdPattern = /^[A-Za-z0-9_-]{1,128}$/;
const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  dateStyle: 'long',
  timeStyle: 'short',
  timeZone: 'Asia/Seoul',
});
const clockFormat = new Intl.DateTimeFormat('ko-KR', {
  timeStyle: 'medium',
  timeZone: 'Asia/Seoul',
  hourCycle: 'h23',
});

async function publicRequest(path, options = {}) {
  const response = await fetch(`/api/public/${path}`, {
    headers: { Accept: 'application/json' },
    credentials: 'omit',
    signal: AbortSignal.timeout(8000),
    ...options,
  });
  if (!response.ok) {
    const error = new Error('Public API request failed');
    error.status = response.status;
    throw error;
  }
  const payload = await response.json();
  if (!Object.hasOwn(payload ?? {}, 'data')) throw new Error('Unexpected response');
  return payload.data;
}

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function setTime(node, value, formatter = dateFormat) {
  const date = new Date(value || NaN);
  if (Number.isNaN(date.getTime())) {
    node.removeAttribute('datetime');
    node.textContent = '—';
  } else {
    node.dateTime = date.toISOString();
    node.textContent = formatter.format(date);
  }
}

function refreshWhileVisible(refresh, milliseconds) {
  window.setInterval(() => {
    if (!document.hidden) refresh();
  }, milliseconds);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });
}

function setMessage(parent, text, retry = false) {
  const message = parent.querySelector('[data-public-message]');
  const button = parent.querySelector('[data-public-retry]');
  if (message.textContent !== text) message.textContent = text;
  message.hidden = !text;
  if (button && !parent.matches('[data-judge-status]')) button.hidden = !retry;
}

function setupSupportShortcut() {
  if (!/^\/support\/?$/.test(location.pathname)) return;
  const params = new URLSearchParams(location.search);
  const tab = params.get('tab');
  if (!['guide', 'rules', 'help', 'privacy', 'contact'].includes(tab)) return;
  params.delete('tab');
  const query = params.size ? `?${params}` : '';
  const target = tab === 'guide' ? '/support/' : `/support/${tab}/`;
  location.replace(`${target}${query}${location.hash}`);
}

function setupContact(form) {
  const fields = form.querySelector('fieldset');
  const status = form.querySelector('[role="status"]');
  fields.disabled = false;
  form.addEventListener('input', (event) => {
    event.target.setCustomValidity?.('');
  });
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (fields.disabled) return;
    const values = Object.fromEntries(
      Array.from(new FormData(form), ([key, value]) => [key, value.trim()]),
    );
    const missing = Object.keys(values).find((key) => !values[key]);
    if (missing) {
      const field = form.elements.namedItem(missing);
      field.setCustomValidity('내용을 입력해 주세요.');
      field.reportValidity();
      return;
    }
    status.dataset.tone = '';
    status.textContent = '문의를 접수하는 중입니다.';
    fields.disabled = true;
    try {
      await publicRequest('contact-inquiries', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      form.reset();
      status.dataset.tone = 'success';
      status.textContent = '문의가 접수되었습니다. 입력하신 이메일로 답변을 보내드릴게요.';
    } catch {
      status.dataset.tone = 'error';
      status.textContent = '문의를 접수하지 못했습니다. 잠시 후 다시 시도하거나 이메일로 문의해 주세요.';
    } finally {
      fields.disabled = false;
    }
  });
}

function noticeLink(id, search) {
  return `/notices/${encodeURIComponent(id)}/${search}`;
}

function setupNoticeList(page) {
  const params = new URLSearchParams(location.search);
  const legacyId = params.get('noticeId');
  if (noticeIdPattern.test(legacyId ?? '')) {
    params.delete('noticeId');
    location.replace(noticeLink(legacyId, params.size ? `?${params}` : ''));
    return;
  }

  const search = page.querySelector('input[name="q"]');
  const form = search.form;
  const list = page.querySelector('[data-notice-list]');
  const pagination = page.querySelector('[data-notice-pagination]');
  let notices;
  let fetching = false;

  function listPath(nextParams) {
    return nextParams.size ? `/notices/?${nextParams}` : '/notices/';
  }

  function render() {
    const current = new URLSearchParams(location.search);
    const emergency = current.get('filter') === 'emergency';
    const query = (current.get('q') ?? '').slice(0, search.maxLength);
    const keyword = query.trim().toLocaleLowerCase('ko-KR');
    search.value = query;
    for (const link of page.querySelectorAll('[data-notice-filter]')) {
      const next = new URLSearchParams();
      if (query) next.set('q', query);
      if (link.dataset.noticeFilter) next.set('filter', link.dataset.noticeFilter);
      link.href = listPath(next);
      link.setAttribute('aria-current', String(Boolean(link.dataset.noticeFilter) === emergency));
    }
    if (!notices) return;
    page.querySelector('[data-notice-count="all"]').textContent = notices.length;
    page.querySelector('[data-notice-count="emergency"]').textContent =
      notices.filter((item) => item.emergency).length;

    const filtered = notices.filter((item) => {
      if (emergency && !item.emergency) return false;
      const text = [item.title, item.summary, item.body].join('\n').toLocaleLowerCase('ko-KR');
      return !keyword || text.includes(keyword);
    });
    const pageCount = Math.max(1, Math.ceil(filtered.length / 20));
    const requested = Number(current.get('page'));
    const pageNumber = Number.isSafeInteger(requested) ? Math.min(pageCount, Math.max(1, requested)) : 1;
    list.replaceChildren(...filtered.slice((pageNumber - 1) * 20, pageNumber * 20).map((item) => {
      const row = element('li');
      const link = element('a', '', 'notice-row');
      const date = element('time');
      const title = element('div', '', 'notice-row-title');
      if (item.emergency) title.append(element('span', '긴급 안내', 'notice-badge'));
      title.append(element('strong', item.title));
      link.href = noticeLink(item.service_notice_id, location.search);
      setTime(date, item.published_at);
      link.append(title, date);
      if (item.summary?.trim() && item.summary.trim() !== item.title.trim()) {
        link.append(element('p', item.summary));
      }
      row.append(link);
      return row;
    }));
    list.hidden = !filtered.length;
    pagination.replaceChildren();
    pagination.hidden = pageCount === 1;
    if (pageCount > 1) {
      const label = element('span', `${pageNumber} / ${pageCount} 페이지`);
      function pageLink(number, caption) {
        const next = new URLSearchParams(current);
        if (number > 1) next.set('page', String(number));
        else next.delete('page');
        const link = element('a', caption, 'public-button public-button--secondary');
        link.href = listPath(next);
        return link;
      }
      if (pageNumber > 1) pagination.append(pageLink(pageNumber - 1, '이전'));
      pagination.append(label);
      if (pageNumber < pageCount) pagination.append(pageLink(pageNumber + 1, '다음'));
    }
    setMessage(page, filtered.length ? '' : notices.length ? '조건에 맞는 공지사항이 없습니다.' : '등록된 공지사항이 없습니다.');
  }

  async function refresh() {
    if (fetching) return;
    fetching = true;
    try {
      const data = await publicRequest('service-notices');
      if (!Array.isArray(data)) throw new Error('Expected a list of notices');
      const updated = data.filter((item) => (
        typeof item?.service_notice_id === 'string' &&
        noticeIdPattern.test(item.service_notice_id) &&
        typeof item.title === 'string'
      )).sort((a, b) => Number(Boolean(b.emergency)) - Number(Boolean(a.emergency)) ||
        String(b.published_at ?? '').localeCompare(String(a.published_at ?? '')));
      if (JSON.stringify(notices) !== JSON.stringify(updated) || page.querySelector('[data-public-retry]').hidden === false) {
        notices = updated;
        render();
      }
    } catch {
      setMessage(page, notices ? '최신 공지를 불러오지 못했습니다. 마지막으로 확인한 목록입니다.' : '공지사항을 불러오지 못했습니다.', true);
    } finally {
      fetching = false;
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const next = new URLSearchParams(location.search);
    const value = search.value.trim();
    if (value) next.set('q', value);
    else next.delete('q');
    next.delete('page');
    history.pushState(null, '', listPath(next));
    render();
  });
  window.addEventListener('popstate', render);
  page.querySelector('[data-public-retry]').addEventListener('click', refresh);
  render();
  refresh();
  refreshWhileVisible(refresh, 15000);
}

function setupNoticeDetail(page) {
  const id = location.pathname.match(/^\/notices\/([A-Za-z0-9_-]{1,128})\/?$/)?.[1] ||
    new URLSearchParams(location.search).get('id');
  const returnParams = new URLSearchParams(location.search);
  returnParams.delete('id');
  page.querySelector('[data-notice-return]').href = returnParams.size ? `/notices/?${returnParams}` : '/notices/';
  const content = page.querySelector('[data-notice-content]');
  const title = page.querySelector('[data-notice-title]');
  const retry = page.querySelector('[data-public-retry]');

  async function refresh() {
    if (!noticeIdPattern.test(id ?? '')) {
      setMessage(page, '게시된 공지사항을 찾을 수 없습니다.');
      return;
    }
    retry.disabled = true;
    try {
      const data = await publicRequest(`service-notices/${encodeURIComponent(id)}`);
      if (data?.service_notice_id !== id || typeof data.title !== 'string') throw new Error('Invalid notice');
      title.textContent = data.title;
      document.title = `${data.title} · ZOJ`;
      const summary = page.querySelector('[data-notice-summary]');
      summary.textContent = data.summary?.trim() !== data.title.trim() ? data.summary ?? '' : '';
      summary.hidden = !summary.textContent;
      page.querySelector('[data-notice-body]').textContent = data.body || '공지사항에 적힌 본문이 없습니다.';
      page.querySelector('[data-notice-emergency]').hidden = !data.emergency;
      setTime(page.querySelector('[data-notice-date]'), data.published_at);
      setMessage(page, '');
      content.hidden = false;
    } catch (error) {
      if (error.status === 404) setMessage(page, '게시된 공지사항을 찾을 수 없습니다.');
      else setMessage(page, '공지사항을 불러오지 못했습니다.', true);
    } finally {
      retry.disabled = false;
    }
  }

  retry.addEventListener('click', refresh);
  refresh();
}

function setupJudgeStatus(page) {
  const count = page.querySelector('[data-judge-count]');
  const checked = page.querySelector('[data-judge-checked]');
  const button = page.querySelector('[data-public-retry]');
  let lastCheck;
  async function refresh() {
    if (button.disabled) return;
    button.disabled = true;
    try {
      const data = await publicRequest('judge-status');
      const active = data?.active_node_count;
      if (!Number.isSafeInteger(active) || active < 0) throw new Error('Invalid judge count');
      count.textContent = active.toLocaleString('ko-KR');
      setMessage(page, active > 0 ? '채점 서버 연결됨' : '연결된 채점 서버가 없습니다.');
      page.dataset.tone = active > 0 ? 'online' : 'offline';
      lastCheck = new Date();
      setTime(checked, lastCheck, clockFormat);
    } catch {
      page.dataset.tone = 'unknown';
      setMessage(page, lastCheck ? '최신 상태를 확인하지 못했습니다. 마지막으로 확인한 수치입니다.' : '채점 서버 연결 상태를 확인하지 못했습니다.');
    } finally {
      button.disabled = false;
    }
  }
  button.addEventListener('click', refresh);
  refresh();
  refreshWhileVisible(refresh, 5000);
}

function setupPenaltyCalculator(form) {
  const wrong = form.elements.namedItem('wrong');
  const penalty = form.elements.namedItem('penalty');
  form.addEventListener('submit', (event) => event.preventDefault());
  wrong.addEventListener('change', () => {
    const count = Number(wrong.value);
    penalty.value = `35 + ${count} × 20 = ${35 + count * 20}분`;
  });
}

setupSupportShortcut();
const contact = document.querySelector('[data-contact]');
if (contact) setupContact(contact);
const notices = document.querySelector('[data-notices]');
if (notices) setupNoticeList(notices);
const notice = document.querySelector('[data-notice-detail]');
if (notice) setupNoticeDetail(notice);
const judge = document.querySelector('[data-judge-status]');
if (judge) setupJudgeStatus(judge);
const calculator = document.querySelector('[data-judge-calc]');
if (calculator) setupPenaltyCalculator(calculator);
