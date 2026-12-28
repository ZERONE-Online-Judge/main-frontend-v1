import { useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Coffee,
  RefreshCw,
} from "lucide-react";
import { Link, Reveal } from "./ui";
import { operatingHistory } from "../../../legacy/data/operatingHistory";
import { createCafeQuestion, countDrink } from "./original/receiptData";

const activities = [
  {
    id: "problems",
    title: "문제집",
    intro: "원하는 문제를 골라 풀고, 친구들과 문제셋을 공유해요.",
  },
  {
    id: "contests",
    title: "대회",
    intro: "개인이나 팀으로 참가하고, 직접 대회를 열 수도 있어요.",
  },
  {
    id: "editor",
    title: "에디터",
    intro: "지문과 테스트를 만들고 여러 풀이로 문제를 검증해요.",
    to: "editor/about",
  },
];

// One small illustration per destination, drawn in the same perspective.
function Mark({ id }) {
  return (
    <svg
      className={"path-mark mark-" + id}
      width="82"
      height="72"
      viewBox="0 0 82 72"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <ellipse
        cx="39"
        cy="62"
        rx="26"
        ry="4.5"
        fill="var(--wash)"
        stroke="none"
      />
      {id === "contests" ? (
        <>
          <path
            fill="var(--wash)"
            d="M23 19h-12c0 13 6 18 17 19m28-19h12c0 13-6 18-17 19"
          />
          <path
            strokeWidth="5"
            stroke="var(--card)"
            d="M20 23h-4q1 7 7 9m35-9h5q-1 7-7 9"
          />
          <path fill="var(--fill)" d="M36 39v7q0 6-7 9h21q-7-3-7-9v-7Z" />
          <path fill="var(--wash)" d="M21 14h37Q58 44 39.5 44T21 14Z" />
          <path
            stroke="none"
            fill="var(--fill)"
            d="M51 15h6Q56 43 39 43l-4-.7c9-3 15-10 16-27Z"
          />
          <path
            fill="var(--card)"
            d="M39.5 19l2.6 5.6 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6-4.4-4.2 6-.8Z"
          />
          <rect
            x="26"
            y="55"
            width="27"
            height="6.8"
            rx="2.4"
            fill="var(--wash)"
          />
          <path d="M10 7l3 3m54 0 3-3M40 4v3" />
        </>
      ) : id === "editor" ? (
        <>
          <rect
            x="10"
            y="12"
            width="54"
            height="44"
            rx="6"
            fill="var(--wash)"
          />
          <path d="M10 23h54M17 17.5h.3m5 0h.3m5 0h.3" />
          <path
            strokeWidth="2.8"
            d="m26 33-6 5.5 6 5.5m12-11 6 5.5-6 5.5m-3.5-14-5 17"
          />
          <path
            fill="var(--card)"
            d="m46 60 2-11 19-24q3-4 7 0l1.5 1.2q3 3 .3 6.5l-19.5 24Z"
          />
          <path fill="var(--fill)" d="m48 49 16-20 8 7-15.7 20.7Z" />
          <path d="m46.5 58.9.7-4.8 4.3 3.4Z" fill="currentColor" />
        </>
      ) : (
        <>
          <path d="M10 19h61v37Q54 52 40 61q-14-9-30-5Z" fill="var(--fill)" />
          <path
            d="M40 55q-9-7-26-6V12q17-1 26 6 9-7 26-6v37q-17-1-26 6Z"
            fill="var(--wash)"
          />
          <path d="M40 18v37M21 23l11 2m-11 5 11 2m-11 5 7 1m20-13 10-2m-10 9 10-2" />
          <circle cx="60" cy="49" r="13" fill="var(--card)" />
          <path strokeWidth="3" d="m54 49 4 4 8-9" />
        </>
      )}
    </svg>
  );
}

export function Services() {
  return (
    <section
      id="explore"
      tabIndex={-1}
      className="wrap home-block home-paths"
      aria-label="ZOJ 둘러보기"
    >
      {activities.map(({ id, title, intro, to }) => (
        <article key={id} id={"explore-" + id} tabIndex={-1}>
          <Link to={to || id} className="path-link">
            <Mark id={id} />
            <h2>
              {title} <ArrowRight size={21} />
            </h2>
            <p>{intro}</p>
          </Link>
        </article>
      ))}
    </section>
  );
}

export function CodingTest() {
  const [q, setQuestion] = useState(() => {let n=7;return createCafeQuestion(()=> (n=n*16807%2147483647)/2147483647)});
  const [answer, write] = useState("");
  const [result, mark] = useState(null);
  const [showCode, toggleCode] = useState(false);
  const count = countDrink(q);
  function refresh() {
    setQuestion(createCafeQuestion());
    mark(null);
    write("");
  }
  return (
    <section
      id="coding-test"
      tabIndex={-1}
      className="home-block cafe"
      aria-labelledby="cafe-title"
    >
      <Reveal cls="wrap cafe-inner">
        <div className="cafe-copy">
          <h2 id="cafe-title">코딩 테스트란?</h2>
          <p>주어진 문제를 코드로 풀어 보는 시험이에요.</p>
          <p>
            카페에서 하루 동안 팔린 음료를 세어 볼까요?
            <br /> 영수증 세 장은 금방 세겠지만, 만 장이라면 어떨까요?
          </p>
          <div className="story-links">
            <Link to="problems">
              첫 문제 풀어보기 <ArrowRight size={17} />
            </Link>
            <Link to="guide">
              채점 방법 <ArrowRight size={17} />
            </Link>
            <Link to="help">
              도움말 <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <div className="coffee-example">
          <div className="coffee-prompt">
            <h3>
              오늘 팔린 <strong>{q.target}</strong>는 모두 몇 잔일까요?
            </h3>
            <button
              type="button"
              onClick={refresh}
              aria-label="다른 주문 보기"
              title="다른 주문 보기"
            >
              <RefreshCw size={15} />
              다른 주문
            </button>
          </div>
          <div className="coffee-orders">
            {q.receipts.map((order, i) => (
              <section key={i} aria-label={"영수증 " + (i + 1)}>
                <h4>
                  <Coffee size={16} />
                  주문 {i + 1}
                </h4>
                {order.map(({ menu, quantity }) => (
                  <div
                    key={menu}
                    data-hit={
                      (result !== null || showCode) && menu === q.target
                    }
                  >
                    <span>{menu}</span>
                    <b>{quantity}잔</b>
                  </div>
                ))}
              </section>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              mark(Number(answer) === count);
            }}
          >
            <label>
              <input
                aria-label="음료 수량"
                autoComplete="off"
                placeholder="0"
                inputMode="numeric"
                pattern="[0-9]+"
                maxLength={3}
                value={answer}
                onChange={(e) => {
                  write(e.target.value);
                  mark(null);
                }}
                required
              />
              잔
            </label>
            <button className="btn" type="submit">
              정답 확인
            </button>
            <button
              className="coffee-code-toggle"
              type="button"
              aria-controls="coffee-solution"
              aria-expanded={showCode}
              onClick={() => toggleCode(!showCode)}
            >
              코드로 보기 <ChevronDown size={16} />
            </button>
          </form>
          <div role="status" className="coffee-answer" data-correct={result}>
            {result === true ? (
              <>
                <Check size={18} />
                맞았어요! {q.target}는 모두 {count}잔이에요.
              </>
            ) : result === false ? (
              "표시된 음료의 잔 수를 다시 더해 보세요."
            ) : null}
          </div>
          <div id="coffee-solution" hidden={!showCode}>
            <p>
              주문을 하나씩 읽다가 이름이 ‘{q.target}’인 음료를 만나면 잔 수를
              더해요.
            </p>
            <pre aria-label="파이썬 풀이">
              <code>
                {"total = 0\n"}
                <b>for</b>
                {" order "}
                <b>in</b>
                {" receipts:\n    "}
                <b>for</b>
                {" name, cups "}
                <b>in</b>
                {" order:\n        "}
                <b>if</b>
                {" name == "}
                <em>{JSON.stringify(q.target)}</em>
                {":\n            total += cups\nprint(total)"}
                <span>{"  # " + count}</span>
              </code>
            </pre>
            <p>
              채점기는 다른 주문을 넣어도 제한 시간과 메모리 안에서 답을
              맞히는지 확인해요.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

const dateText = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});
export function Contests() {
  return (
    <section
      id="past-contests"
      tabIndex={-1}
      aria-labelledby="past-title"
      className="wrap home-block home-events"
    >
      <Reveal>
        <div className="past-heading">
          <h2 id="past-title">ZOJ에서 열린 대회</h2>
          <Link className="more" to="contests/host">
            대회 개최 문의 <ArrowRight size={17} />
          </Link>
        </div>
        <ol className="past-list">
          {operatingHistory.map((e) => (
            <li key={e.id}>
              <details>
                <summary>
                  <span className="event-info">
                    <time dateTime={e.date}>
                      {dateText.format(new Date(e.date))}
                    </time>
                    <strong>{e.title}</strong>
                    <span>{e.organization}</span>
                  </span>
                  <span className="event-size">
                    {e.participants}명 참여 <i /> {e.problems}문제 <i />{" "}
                    {e.duration}
                  </span>
                  <ChevronDown size={20} />
                </summary>
                <div className="past-details">
                  {e.name && <p lang="en">{e.name}</p>}
                  <p>
                    {e.teams}팀 · 테스트케이스 {e.testCases}개 ·{" "}
                    {e.submissionScope} {e.submissions}건
                  </p>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
