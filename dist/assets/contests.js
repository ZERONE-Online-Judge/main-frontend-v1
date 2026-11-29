(() => {
  const feed = document.querySelector('[data-contest-feed]');
  if (!feed) return;

  const message = feed.querySelector('[data-contest-message]');
  const status = feed.querySelector('[data-contest-status]');
  const retry = feed.querySelector('[data-contest-retry]');
  const list = feed.querySelector('[data-contest-items]');
  const phaseLabels = new Map([['running', '진행 중'], ['before', '진행 예정'], ['ended', '종료']]);
  const dates = new Intl.DateTimeFormat('ko-KR', {
    dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Seoul',
  });

  function element(tag, className, label) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (label) node.textContent = label;
    return node;
  }

  function contestRow(contest) {
    const phase = phaseLabels.get(contest?.phase);
    if (!phase || typeof contest.title !== 'string' || !contest.title.trim() || typeof contest.url !== 'string') return null;

    let link;
    try {
      link = new URL(contest.url);
    } catch {
      return null;
    }
    if (link.origin !== 'https://contest.zoj.kr' || link.username || link.password || !/^\/contests\/[^/]+\/?$/.test(link.pathname)) return null;

    const anchor = element('a', 'contest-row');
    anchor.href = link.href;
    const name = element('div');
    name.append(element('strong', 'contest-row-title', contest.title));
    if (typeof contest.organization_name === 'string' && contest.organization_name.trim()) {
      name.append(element('span', 'contest-row-organization', contest.organization_name));
    }
    anchor.append(element('span', `contest-phase contest-phase--${contest.phase}`, phase), name);

    const dateValue = contest.phase === 'ended' ? contest.end_at : contest.start_at;
    const date = new Date(typeof dateValue === 'string' ? dateValue : NaN);
    if (Number.isFinite(date.getTime())) {
      const time = element('time', 'contest-time', dates.format(date));
      time.dateTime = date.toISOString();
      anchor.append(time);
    }
    const arrow = element('span', 'contest-row-arrow', '→');
    arrow.setAttribute('aria-hidden', 'true');
    anchor.append(arrow);

    const item = element('li');
    item.append(anchor);
    return item;
  }

  function showMessage(text, canRetry = false) {
    list.hidden = true;
    message.hidden = false;
    status.textContent = text;
    retry.hidden = !canRetry;
  }

  async function loadContests() {
    showMessage('대회 일정을 불러오는 중입니다.');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5500);
    try {
      const response = await fetch('/api/main/v1/contests', {
        credentials: 'omit', signal: controller.signal,
      });
      if (!response.ok) throw new Error('Contest feed failed');
      const { data, meta } = await response.json();
      if (!Array.isArray(data) || meta?.available !== true) throw new Error('Contest feed unavailable');
      if (data.length === 0) {
        showMessage('공개된 대회가 없습니다.');
        return;
      }
      const rows = data.slice(0, 4).map(contestRow).filter(Boolean);
      if (!rows.length) throw new Error('Contest feed has no valid entries');
      list.replaceChildren(...rows);
      list.hidden = false;
      message.hidden = true;
    } catch {
      showMessage('대회 정보를 불러오지 못했습니다. 전체 대회 보기에서 확인할 수 있습니다.', true);
    } finally {
      clearTimeout(timeout);
    }
  }

  retry.addEventListener('click', loadContests);
  loadContests();
})();
