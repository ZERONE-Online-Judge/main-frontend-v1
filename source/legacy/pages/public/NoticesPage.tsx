import { NoticeContent } from '@zoj/notice-content';
import '@zoj/notice-content/styles.css';
import { useQuery } from '@tanstack/react-query';
import InterfaceIcon from '@/components/common/InterfaceIcon';
import { createElement, Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import type { ServiceNotice } from '@/domains/serviceCommunication/types';
import { getPublicServiceNotices } from '@/domains/serviceCommunication/api';
import useDocumentVisibility from '@/shared/hooks/useDocumentVisibility';
import './NoticesPage.css';

const NOTICE_PAGE_SIZE = 20;

function noticePath(id: string) {
  return '/notices/' + encodeURIComponent(id);
}

function summaryOf(notice: ServiceNotice) {
  const summary = notice.summary?.trim();
  return summary === notice.title.trim() ? '' : summary;
}

export default function NoticesPage() {
  const [params] = useSearchParams();
  const { noticeId } = useParams();
  const navigate = useNavigate();
  const visible = useDocumentVisibility();
  const requestedId =
    (noticeId === 'detail.html'
      ? params.get('id')
      : noticeId === 'index.html'
        ? null
        : noticeId) ??
    params.get('noticeId') ??
    '';
  const detail = Boolean(requestedId) || noticeId === 'detail.html';
  const search = params.get('q') ?? '';
  const emergencyOnly = params.get('filter') === 'emergency';
  const requestedPage = Number(params.get('page'));
  const notices = useQuery({
    queryKey: ['public-service-notices'],
    queryFn: getPublicServiceNotices,
    refetchInterval: visible ? 15_000 : false,
    refetchIntervalInBackground: false,
  });
  const ordered = useMemo(
    () =>
      [...(notices.data ?? [])].sort(
        (a, b) =>
          (a.pin_order ?? Infinity) - (b.pin_order ?? Infinity) ||
          Number(b.emergency) - Number(a.emergency) ||
          Date.parse(b.published_at) - Date.parse(a.published_at),
      ),
    [notices.data],
  );
  const filtered = useMemo(() => {
    const keyword = search.trim().toLocaleLowerCase('ko-KR');
    return ordered.filter(
      (notice) =>
        (!emergencyOnly || notice.emergency) &&
        (!keyword ||
          `${notice.title}\n${notice.summary}\n${notice.body}\n@${notice.author_handle ?? 'ZOJ 운영진'}`
            .toLocaleLowerCase('ko-KR')
            .includes(keyword)),
    );
  }, [ordered, search, emergencyOnly]);
  // A shared article remains readable even if its original filters no longer match.
  const selected = ordered.find((notice) => notice.service_notice_id === requestedId);
  const openedId = visible && detail ? selected?.service_notice_id : undefined;
  useEffect(() => {
    if (!openedId) return;
    window.dispatchEvent(new CustomEvent('zoj:notice-open', { detail: openedId }));
    return () => {
      window.dispatchEvent(new CustomEvent('zoj:notice-open', { detail: null }));
    };
  }, [openedId]);
  const selectedIndex = selected ? filtered.indexOf(selected) : -1;
  const totalPages = Math.max(1, Math.ceil(filtered.length / NOTICE_PAGE_SIZE));
  const currentPage =
    selectedIndex >= 0
      ? Math.floor(selectedIndex / NOTICE_PAGE_SIZE) + 1
      : Math.min(
          totalPages,
          Math.max(1, Number.isSafeInteger(requestedPage) ? requestedPage : 1),
        );
  const offset = (currentPage - 1) * NOTICE_PAGE_SIZE;
  const pageNotices = filtered.slice(offset, offset + NOTICE_PAGE_SIZE);
  const lastRead = useRef('');
  const [locale, setLocale] = useState(() =>
    typeof document === 'undefined' ? 'ko' : document.documentElement.lang,
  );
  useEffect(() => {
    const change = () => setLocale(document.documentElement.lang);
    window.addEventListener('zoj:languagechange', change);
    return () => window.removeEventListener('zoj:languagechange', change);
  }, []);
  const date = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        timeZone: 'Asia/Seoul',
        ...(detail ? { hour: '2-digit', minute: '2-digit' } : {}),
      }),
    [locale, detail],
  );

  // Direct links arrive with the article metadata. Keep it in sync on client navigation.
  const selectedTitle = selected?.title;
  useEffect(() => {
    if (detail && notices.isPending) return;
    const translate = (window as Window & { zojTranslate?: (text: string) => string })
      .zojTranslate;
    const label = translate?.('공지사항') ?? '공지사항';
    document.title = [selectedTitle, label, 'ZOJ'].filter(Boolean).join(' · ');
    const path = requestedId ? noticePath(requestedId) : '/notices/';
    const url = new URL(path, window.location.origin).href;
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', url);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title);
  }, [selectedTitle, locale, detail, requestedId, notices.isPending]);

  useEffect(() => {
    if (detail) {
      lastRead.current = requestedId;
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.getElementById('notice-heading')?.focus({ preventScroll: true });
    } else if (lastRead.current) {
      const row = document.getElementById('notice-' + lastRead.current);
      lastRead.current = '';
      if (row) {
        row.focus({ preventScroll: true });
        row.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      } else window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [detail, requestedId, notices.isPending]);

  function locationFor(id?: string, page = currentPage) {
    const next = new URLSearchParams(params);
    next.delete('noticeId');
    next.delete('id');
    if (page > 1) next.set('page', String(page));
    else next.delete('page');
    return { pathname: id ? noticePath(id) : '/notices/', search: next.toString() };
  }
  function updateFilter(key: 'q' | 'filter', value: string) {
    const next = new URLSearchParams(locationFor(undefined, 1).search);
    if (value) next.set(key, value);
    else next.delete(key);
    navigate(
      { pathname: '/notices/', search: next.toString() },
      { replace: key === 'q', preventScrollReset: true },
    );
  }

  const feedback = notices.isError ? (
    <div className="notices-message" role="alert">
      <strong>공지사항을 불러오지 못했습니다.</strong>
      {notices.data && <p>지금 보이는 내용은 마지막으로 가져온 공지입니다.</p>}
      <button
        disabled={notices.isFetching}
        onClick={() => void notices.refetch()}
        type="button"
      >
        <InterfaceIcon name="refresh" size={15} /> 다시 시도
      </button>
    </div>
  ) : notices.isPending ? (
    <div className="notices-message" role="status">
      공지사항을 불러오는 중입니다.
    </div>
  ) : null;

  if (detail) {
    const back = locationFor();
    return (
      <div className="notice-board notice-reader">
        <nav className="notice-actions" aria-label="공지사항">
          <Link to={back}>
            <InterfaceIcon name="arrowLeft" size={17} /> 공지사항 목록
          </Link>
          {selected && <CopyNoticeLink key={requestedId} id={requestedId} />}
        </nav>
        {feedback}
        {selected ? (
          <>
            <article className="notice-article" aria-labelledby="notice-heading">
              <header>
                <NoticeLabels notice={selected} />
                <h1 id="notice-heading" tabIndex={-1} data-user-content>
                  {selected.title}
                </h1>
                <NoticeMeta notice={selected} date={date} />
              </header>
              {summaryOf(selected) && (
                <p className="notice-summary" data-user-content>
                  {summaryOf(selected)}
                </p>
              )}
              {selected.body || selected.attachments?.length ? (
                <div data-user-content>
                  <NoticeContent notice={selected} />
                </div>
              ) : (
                !summaryOf(selected) && <p>별도로 등록된 본문이 없습니다.</p>
              )}
            </article>
            {selectedIndex >= 0 && filtered.length > 1 && (
              <nav className="notice-neighbors" aria-label="다른 공지사항">
                {[-1, 1].map((step) => {
                  const index = selectedIndex + step;
                  const sibling = filtered[index];
                  if (!sibling) return null;
                  return (
                    <Link
                      key={step}
                      to={locationFor(
                        sibling.service_notice_id,
                        Math.floor(index / NOTICE_PAGE_SIZE) + 1,
                      )}
                    >
                      <span>{step < 0 ? '이전 글' : '다음 글'}</span>
                      <strong data-user-content>{sibling.title}</strong>
                      <InterfaceIcon name="chevronRight" size={17} />
                    </Link>
                  );
                })}
              </nav>
            )}
            <Link className="notice-return" to={back}>
              목록으로
            </Link>
          </>
        ) : (
          notices.data && (
            <div className="notices-message" role="status">
              <h1 id="notice-heading" tabIndex={-1}>
                요청한 공지가 없습니다.
              </h1>
              <Link to="/notices/">
                전체 공지 보기 <InterfaceIcon name="arrowRight" size={16} />
              </Link>
            </div>
          )
        )}
      </div>
    );
  }

  return (
    <div className="notice-board">
      <header className="notices-hero">
        <div className="notices-inner">
          <h1>공지사항</h1>
          <p>서비스 업데이트, 점검과 긴급 안내를 확인합니다.</p>
          <img src="/assets/notice-speaker.svg" width="360" height="184" alt="" />
        </div>
      </header>
      <section className="notices-inner notices-content" aria-label="공지 목록">
        <div className="notices-toolbar">
          <div className="notices-filters" role="group" aria-label="공지 유형">
            <button
              type="button"
              aria-pressed={!emergencyOnly}
              onClick={() => updateFilter('filter', '')}
            >
              전체 <span>{notices.data ? ordered.length : '—'}</span>
            </button>
            <button
              type="button"
              aria-pressed={emergencyOnly}
              onClick={() => updateFilter('filter', 'emergency')}
            >
              긴급 안내{' '}
              <span>
                {notices.data ? ordered.filter((item) => item.emergency).length : '—'}
              </span>
            </button>
          </div>
          <div className="notices-search" role="search">
            <InterfaceIcon name="search" size={18} />
            <input
              type="search"
              aria-label="공지 검색"
              value={search}
              onChange={(event) => updateFilter('q', event.target.value)}
              placeholder="제목·내용·작성자 검색"
            />
            {search && (
              <button
                type="button"
                aria-label="검색어 지우기"
                onClick={() => updateFilter('q', '')}
              >
                <InterfaceIcon name="close" size={16} />
              </button>
            )}
          </div>
        </div>
        {feedback}
        {notices.data && (
          <>
            {search.trim() && (
              <p className="notices-results" role="status">
                검색 결과 <strong>{filtered.length}</strong>
              </p>
            )}
            {pageNotices.length ? (
              <ul className="notices-list">
                {pageNotices.map((notice) => (
                  <li key={notice.service_notice_id}>
                    <Link
                      id={'notice-' + notice.service_notice_id}
                      to={locationFor(notice.service_notice_id)}
                    >
                      <div className="notice-copy">
                        <div className="notice-headline">
                          <NoticeLabels notice={notice} />
                          <h2 data-user-content>{notice.title}</h2>
                          {createElement('zoj-notice-badge', { 'notice-id': notice.service_notice_id })}
                        </div>
                        {summaryOf(notice) && <p data-user-content>{summaryOf(notice)}</p>}
                        <NoticeMeta notice={notice} date={date} />
                      </div>
                      <InterfaceIcon name="chevronRight" className="notice-arrow" size={20} />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="notices-message" role="status">
                <strong>
                  {ordered.length
                    ? '조건에 맞는 공지가 없습니다.'
                    : '등록된 공지사항이 없습니다.'}
                </strong>
                {ordered.length > 0 && (
                  <Link to="/notices/">
                    전체 공지 보기 <InterfaceIcon name="arrowRight" size={16} />
                  </Link>
                )}
              </div>
            )}
            {totalPages > 1 && (
              <Pagination
                current={currentPage}
                total={totalPages}
                onChange={(page) => {
                  navigate(locationFor(undefined, page));
                  document
                    .querySelector<HTMLElement>('.notices-content')
                    ?.scrollIntoView({ block: 'start', behavior: 'instant' });
                }}
              />
            )}
          </>
        )}
      </section>
      <aside className="notices-inner notices-help">
        <p>대회별 공지와 문제 관련 질문은 해당 대회 게시판에서 확인하세요.</p>
        <a href="https://contest.zoj.kr/contests">
          대회 목록 <InterfaceIcon name="arrowRight" size={15} />
        </a>
        <a href="/support/help/">
          도움말 <InterfaceIcon name="arrowRight" size={15} />
        </a>
      </aside>
    </div>
  );
}

function NoticeLabels({ notice }: { notice: ServiceNotice }) {
  return (
    <>
      {notice.pin_order != null && (
        <span className="notice-pin">
          <InterfaceIcon name="pin" size={13} /> 상단 고정
        </span>
      )}
      {notice.emergency && <span className="notice-urgent">긴급 안내</span>}
    </>
  );
}

function NoticeMeta({ notice, date }: { notice: ServiceNotice; date: Intl.DateTimeFormat }) {
  return (
    <div className="notice-meta">
      <span>
        <span className="sr-only">작성자 </span>
        {notice.author_handle ? '@' + notice.author_handle : 'ZOJ 운영진'}
      </span>
      <time dateTime={notice.published_at}>{date.format(new Date(notice.published_at))}</time>
    </div>
  );
}

function CopyNoticeLink({ id }: { id: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  useEffect(() => {
    if (status === 'idle') return;
    const timer = window.setTimeout(() => setStatus('idle'), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);
  return (
    <button
      type="button"
      aria-live="polite"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(new URL(noticePath(id), location.origin).href);
          setStatus('copied');
        } catch {
          setStatus('failed');
        }
      }}
    >
      {status === 'copied' ? (
        <InterfaceIcon name="check" size={16} />
      ) : (
        <InterfaceIcon name="link" size={16} />
      )}
      {status === 'copied' ? '복사 완료' : status === 'failed' ? '복사 실패' : '링크 복사'}
    </button>
  );
}

function Pagination({
  current,
  total,
  onChange,
}: {
  current: number;
  total: number;
  onChange: (page: number) => void;
}) {
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);
  return (
    <nav className="notices-pagination" aria-label="페이지 이동">
      <button
        aria-label="이전 페이지"
        disabled={current <= 1}
        onClick={() => onChange(current - 1)}
        type="button"
      >
        <InterfaceIcon name="chevronLeft" size={17} />
      </button>
      {pages.map((page, i) => (
        <Fragment key={page}>
          {i > 0 && page - pages[i - 1] > 1 && <span aria-hidden="true">…</span>}
          <button
            aria-current={current === page ? 'page' : undefined}
            onClick={() => onChange(page)}
            type="button"
          >
            {page}
          </button>
        </Fragment>
      ))}
      <button
        aria-label="다음 페이지"
        disabled={current >= total}
        onClick={() => onChange(current + 1)}
        type="button"
      >
        <InterfaceIcon name="chevronRight" size={17} />
      </button>
    </nav>
  );
}
