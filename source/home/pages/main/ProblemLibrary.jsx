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
    <section className="home-block practice-band" aria-labelledby="practice-title">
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
        <div className="practice-book">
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
    <div className="practice-book contest-stand">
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
    <section className="home-block contest-band" aria-labelledby="contest-band-title">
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
