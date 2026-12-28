import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, Reveal } from "./ui";
import "./ProblemLibrary.css";

function OpenBook() {
  return (
    <svg viewBox="0 0 560 294" fill="none" aria-hidden="true">
      <path d="M24 64Q148 42 280 73Q412 42 536 64L548 257Q433 242 310 273Q280 287 250 273Q127 242 12 257Z"
        fill="var(--cover)" stroke="var(--cover)" strokeWidth="12" strokeLinejoin="round" />
      <path d="M23 49Q154 14 280 62Q406 14 537 49L544 242Q405 226 280 267Q155 226 16 242Z"
        fill="var(--leaves)" stroke="var(--rule)" strokeWidth="2" />
      <path d="M30 41Q161 6 280 54Q399 6 530 41L537 232Q405 211 280 260Q155 211 23 232Z"
        fill="var(--card)" stroke="var(--rule)" strokeWidth="2" />
      <path d="M280 48C211 12 116 5 44 28Q38 30 38 37L31 219Q31 224 37 223C122 206 213 218 280 253C347 218 438 206 523 223Q529 224 529 219L522 37Q522 30 516 28C444 5 349 12 280 48Z"
        fill="var(--card)" stroke="var(--rule)" strokeWidth="2" />
      <path d="M264 42L280 49L296 42V244L280 252L264 244Z" fill="var(--fold)" />
      <path d="M280 49V252" stroke="var(--rule)" strokeWidth="2" />
      <path d="M461 17L488 21V82L474 70L461 78Z" fill="var(--ribbon)" />
      <path d="M461 17Q461 11 469 12L494 16Q488 16 488 21Z" fill="var(--good)" />
      <g stroke="var(--rule)" strokeWidth="4" strokeLinecap="round">
        <path d="M81 172Q143 165 213 180M81 186Q125 181 167 186" />
        <path d="M347 180Q417 165 479 172M347 194Q393 185 438 185" />
      </g>
    </svg>
  );
}

function BookPage({ to, label, count }) {
  return (
    <Link to={to} className="practice-page">
      <span>{label}<ArrowUpRight size={17} aria-hidden="true" /></span>
      {Number.isSafeInteger(count) && count >= 0
        ? <strong>{count.toLocaleString("ko-KR")}<small>개</small></strong>
        : <strong className="practice-browse">목록 보기</strong>}
    </Link>
  );
}

function useCounts(path) {
  const [counts, setCounts] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch(path, { signal: controller.signal, credentials: "omit" })
      .then(response => response.ok ? response.json() : null)
      .then(data => { if (!controller.signal.aborted) setCounts(data); })
      .catch(() => { /* Navigation stays available if counts fail. */ });
    return () => controller.abort();
  }, [path]);
  return counts;
}

export default function ProblemLibrary() {
  const counts = useCounts("/api/main/v1/problems/overview");

  return (
    <section id="explore-problems" tabIndex={-1} className="home-block practice-band" aria-labelledby="practice-title">
      <Reveal cls="wrap practice-inner">
        <div className="practice-copy">
          <h2 id="practice-title">ZOJ 문제집</h2>
          <p>난이도와 알고리즘별로 문제를 찾고, 나만의 문제셋을 만들어 보세요.</p>
          <p>solved.ac 계정을 연동하면 이전에 푼 공개 문제까지 자동으로 기록돼요.</p>
          <div className="practice-actions">
            <Link to="problems" className="btn">문제 풀러 가기 <ArrowRight size={17} /></Link>
            <Link to="solved" className="more">
              <img width="32" height="32" src="https://sso.zoj.kr/static/solved-ac.svg" loading="lazy" alt="" />
              solved.ac 연동하기 <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="practice-visual">
          <OpenBook />
          <BookPage to="problems" label="공개 문제" count={counts?.problem_count} />
          <BookPage to="workbooks" label="공개 문제셋" count={counts?.workbook_count} />
        </div>
      </Reveal>
    </section>
  );
}

function TrophyStand({ counts }) {
  const count = n => Number.isSafeInteger(n) && n >= 0 ? <>{n.toLocaleString("ko-KR")}<small>개</small></> : "–";
  return (
    <div className="practice-visual contest-stand">
      <svg viewBox="0 0 560 294" fill="none" aria-hidden="true">
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M237 43H208Q204 88 253 91M323 43H352Q356 88 307 91" stroke="#eaa43a" strokeWidth="10" />
          <path d="M270 99H290V123L307 133H253L270 123Z" fill="#eaa43a" />
          <path d="M232 28H328Q324 113 280 113Q236 113 232 28" fill="#ffc958" />
          <path d="M280 28H328Q324 113 280 113Z" fill="#f6b347" />
          <path d="M280 46L287 60L303 62L291 73L294 89L280 81L266 89L269 73L257 62L273 60Z" fill="#fffaeb" />
          <path d="M230 27H330" stroke="#ffdc87" strokeWidth="10" />
          <path d="M248 136H312" stroke="var(--cover)" strokeWidth="12" />
          <path d="M75 105L62 119M399 56L409 42M177 70L163 63M491 109L504 119" stroke="var(--cover)" strokeWidth="8" />
          <path d="M108 52L112 66L126 70L112 74L108 88L104 74L90 70L104 66ZM450 85L454 99L468 103L454 107L450 121L446 107L432 103L446 99Z" fill="var(--ribbon)" />
          <path d="M14 168H209V262H14ZM351 168H546V262H351Z" fill="var(--card)" stroke="var(--rule)" strokeWidth="2"/>
          <path d="M14 264H546" stroke="var(--cover)" strokeWidth="10"/>
          <path d="M42 168L60 142H500L518 168Z" fill="var(--leaves)" />
          <path d="M209 142H351V270H209Z" fill="var(--cover)"/>
          <path d="M265 195L284 182V231M266 231H302" stroke="white" strokeWidth="12"/>
        </g>
      </svg>
      <div className="practice-page"><span>전체 대회</span><strong>{count(counts?.total)}</strong></div>
      <div className="practice-page"><span>비공개 대회</span><strong>{count(counts?.private)}</strong></div>
    </div>
  );
}

export function ContestBand() {
  const counts = useCounts("/api/main/v1/contests/counts");
  return (
    <section id="explore-contests" tabIndex={-1} className="home-block contest-band" aria-labelledby="contest-band-title">
      <Reveal cls="wrap practice-inner">
        <div className="practice-copy">
          <h2 id="contest-band-title">ZOJ 대회</h2>
          <p>개인전부터 팀전까지, 실시간 순위표에서 내 순위를 확인하며 도전해 보세요.</p>
          <p>학교나 동아리에서 초대한 사람만 참가하는 비공개 대회도 열 수 있어요.</p>
          <div className="practice-actions">
            <Link to="contests" className="btn">대회 둘러보기 <ArrowRight size={17} /></Link>
            <Link to="contests/host" className="more">대회 개최 문의 <ArrowUpRight size={17} /></Link>
          </div>
        </div>
        <TrophyStand counts={counts?.data} />
      </Reveal>
    </section>
  );
}

function EditorWindow() {
  return (
    <div className="practice-visual">
      <svg viewBox="0 0 560 294" fill="none" aria-hidden="true">
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M33 118L38 133L53 138L38 143L33 158L28 143L13 138L28 133ZM491 14L495 27L508 31L495 35L491 48L487 35L474 31L487 27Z" fill="var(--ribbon)" />
          <path d="M29 60L42 73M77 10L82 21M517 210L536 218M501 239L511 252" stroke="var(--cover)" strokeWidth="7" />
          <rect x="66" y="33" width="392" height="232" rx="20" fill="var(--cover)" />
          <rect x="70" y="28" width="384" height="228" rx="17" fill="var(--card)" stroke="var(--rule)" strokeWidth="2" />
          <path d="M69 70V45Q69 27 87 27H437Q455 27 455 45V70Z" fill="var(--cover)" />
          <circle cx="94" cy="49" r="6" fill="#ff9285" />
          <circle cx="114" cy="49" r="6" fill="#ffcf66" />
          <circle cx="134" cy="49" r="6" fill="#62e0bd" />
          <path d="M275 70V255" stroke="var(--rule)" strokeWidth="2" />
          <g strokeWidth="9">
            <path d="M114 98L98 112L114 126M163 98L179 112L163 126M145 93L132 131" stroke="var(--cover)" />
            <path d="M102 161H138M122 213H195" stroke="var(--sky)" />
            <path d="M156 161H234M184 187H216" stroke="var(--rule)" />
            <path d="M122 187H166" stroke="var(--ribbon)" />
          </g>
          {[112, 159, 206].map(y => (
            <g key={y} transform={"translate(316 " + y + ")"}>
              <circle r="15" fill="var(--ribbon)" />
              <path d="M-7 0L-2 5L7 -5" stroke="var(--card)" strokeWidth="4.5" />
              <path d="M31 0H97" stroke="var(--rule)" strokeWidth="9" />
            </g>
          ))}
          <g transform="translate(354 277) rotate(-48)">
            <path d="M0 0L43 -23H207V23H43Z" fill="#ffdda1" />
            <path d="M0 0L17 -9V9Z" fill="var(--cover)" />
            <path d="M43 -23H203V23H43Z" fill="#ffca5a" />
            <path d="M43 6H203V23H43Z" fill="#eca13a" />
            <path d="M43 -23H203V-12H43Z" fill="#ffe08b" />
            <path d="M202 -23H221Q234 -23 234 -10V10Q234 23 221 23H202Z" fill="#f28a82" />
            <path d="M194 -23H209V23H194Z" fill="var(--cover)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function EditorBand() {
  return (
    <section id="explore-editor" tabIndex={-1} className="home-block editor-band" aria-labelledby="editor-band-title">
      <Reveal cls="wrap practice-inner">
        <div className="practice-copy">
          <h2 id="editor-band-title">ZOJ 에디터</h2>
          <p>지문과 테스트케이스를 만들고, 여러 풀이로 문제를 검증해 보세요.</p>
          <p>완성한 문제는 대회에 출제하거나 문제집에 공개를 요청할 수 있어요.</p>
          <div className="practice-actions">
            <Link to="editor" className="btn">에디터 열기 <ArrowRight size={17} /></Link>
            <Link to="editor/guide" className="more">문제 제작 가이드 <ArrowUpRight size={17} /></Link>
          </div>
        </div>
        <EditorWindow />
      </Reveal>
    </section>
  );
}
