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
