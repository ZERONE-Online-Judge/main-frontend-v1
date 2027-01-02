import {useRef,useEffect} from 'react';
const destinations = {
 editor:'https://editor.zoj.kr/','editor/guide':'https://editor.zoj.kr/help',
 contests:'https://contest.zoj.kr/',guide:'https://contest.zoj.kr/judge-status',
 'contests/host':'https://contest.zoj.kr/support/host',
 problems:'https://problems.zoj.kr/',catalog:'https://problems.zoj.kr/problems',help:'/support/help/',
 workbooks:'https://problems.zoj.kr/problems/workbooks',
 solved:'https://sso.zoj.kr/account#solved-ac'
};
export function Link({to,...props}) {return <a href={destinations[to] || to} {...props} />}
export function Reveal({ children, cls = "" }) {
  const el = useRef(null);
  useEffect(() => {
    const e = el.current;
    if (e.getBoundingClientRect().top < window.innerHeight - 10) return;
    const obs = new IntersectionObserver(
      ([x]) => {
        if (x.isIntersecting) {
          e.classList.remove("out");
          obs.disconnect();
        }
      },
      { rootMargin: "0px 0px -3% 0px" },
    );
    e.classList.add("out");
    obs.observe(e);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={el} className={"reveal " + cls}>
      {children}
    </div>
  );
}
