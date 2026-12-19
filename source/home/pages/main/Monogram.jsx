import { useEffect, useRef } from "react";
import { ArrowDown, CodeXml, Check } from "lucide-react";
import { usePublicEasterEggs } from "@/components/public/easterEggs/context";
import { Link } from "./ui";
function Model() {
  const { openSnake, snakeActive } = usePublicEasterEggs();
  const ref = useRef(),
    rotate = useRef(),
    dot = useRef(),
    canvas = useRef(),
    theme = "a";
  useEffect(() => {
    const el = ref.current,
      root = el.parentElement,
      rotateButton = rotate.current,
      dotButton = dot.current;
    let active = true,
      visible = true,
      disposed = false,
      playing = false,
      scene,
      frame = 0,
      last = 0,
      t = 0,
      tx = 0,
      ty = 0,
      x = 0,
      y = 0,
      twirl = -4000;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    function move(e) {
      const r = root.getBoundingClientRect();
      tx = Math.max(
        -1,
        Math.min(1, ((e.clientX - r.left - r.width / 2) * 2) / r.width),
      );
      ty = Math.max(
        -1,
        Math.min(1, ((e.clientY - r.top - r.height / 2) * 2) / r.height),
      );
    }
    function reset() {
      tx = ty = 0;
    }
    function turn() {
      if (performance.now() - twirl > 1100) twirl = performance.now();
    }
    function animate(now) {
      if (!active || !visible) return;
      frame = requestAnimationFrame(animate);
      if (document.hidden || now - last < 24) return;
      // Hide the square once, then leave the GPU free for the game.
      const nextPlaying = dotButton.dataset.playing === "true";
      if (playing && nextPlaying) return;
      playing = nextPlaying;
      last = now;
      t = now * 0.001;
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      const v = Math.min(1, Math.max(0, (now - twirl) / 1100)),
        spin = v === 1 ? 0 : v * v * (3 - 2 * v);
      const scroll = Math.min(1, scrollY / 760);
      const ax = -y * 0.14 + scroll * 0.395 + Math.sin(t * 0.68) * 0.028,
        ay = x * 0.235 + Math.sin(t * 0.83) * 0.062;
      if (scene) {
        // Anchor the hit target to the moving 3D dot, even during a tilt.
        const point = scene.paint(ax, ay, spin, !playing);
        dotButton.style.left = (1 + point.x) * 50 + "%";
        dotButton.style.top = (1 - point.y) * 50 + "%";
      } else
        el.style.transform =
          "rotateY(" + (ay + spin * 6.283) + "rad) rotateX(" + -ax + "rad)";
      root.style.setProperty("--dx", x * 14 + "px");
      root.style.setProperty("--dy", y * 9 + scroll * 42 + "px");
    }
    const obs = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(animate);
    });
    obs.observe(root);
    window.addEventListener("pointermove", move);
    window.addEventListener("blur", reset);
    rotateButton.addEventListener("click", turn);
    const test = document.createElement("canvas"),
      gl = test.getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (gl) {
      const ext = gl.getExtension("WEBGL_debug_renderer_info"),
        soft =
          ext &&
          /swiftshader|llvmpipe/i.test(
            gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
          );
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (!soft)
        import("./type3d")
          .then(({ create }) => {
            if (disposed) return;
            scene = create(canvas.current, theme);
            playing = false;
            el.style.transform = "";
            el.classList.add("loaded");
          })
          .catch(() => el.classList.remove("loaded"));
    }
    return () => {
      disposed = true;
      active = false;
      obs.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);
      rotateButton.removeEventListener("click", turn);
      scene?.dispose();
      el.style.transform = "";
      el.classList.remove("loaded");
    };
  }, [theme]);
  return (
    <div ref={ref} className="mono3d">
      <button
        type="button"
        ref={rotate}
        className="mono-rotate"
        aria-label="ZOJ 회전"
      />
      <div className="mono-word">
        <span aria-hidden="true">
          Z<i>O</i>J
        </span>
        <button
          type="button"
          ref={dot}
          className="home-monogram-dot"
          aria-label="ZOJ 네모 점"
          aria-haspopup="dialog"
          data-playing={snakeActive}
          onClick={(event) => {
            event.currentTarget.focus({ preventScroll: true });
            openSnake(event.currentTarget.getBoundingClientRect());
          }}
        />
      </div>
      <canvas ref={canvas} key={theme} aria-hidden="true" />
    </div>
  );
}
export default function Monogram() {
  const theme = "a";
  return (
    <section className="launch">
      <div className="aurora" />
      <div className="wrap launchWrap">
        <div className="launchHead">
          <span>
            {theme === "c" ? "제로원 온라인 저지" : "ZERONE ONLINE JUDGE"}
          </span>
          <h1>
            {theme !== "c" ? (
              <>
                프로그래밍 대회와 <span>알고리즘 문제 풀이</span>
              </>
            ) : (
              <>
                Zerone <span>Online Judge</span>
              </>
            )}
          </h1>
          <p>문제를 만들고, 대회를 열고, 함께 풀어요.</p>
        </div>
        <div className="universe">
          <div className="halo" />
          <div className="orbit first">
            <i />
          </div>
          <div className="orbit second">
            <i />
          </div>
          <Model />
          <Link to="editor" className="satellite code">
            <i>
              <CodeXml />
            </i>
            <div>
              <small>C++17</small>
              <strong>int main() {"{ return 0; }"}</strong>
            </div>
          </Link>
          <Link to="guide" className="satellite result">
            <i>
              <Check />
            </i>
            <div>
              <small>판정 예시</small>
              <strong>Accepted</strong>
            </div>
          </Link>
          <span className="satStar one">✳</span>
          <span className="satStar two">✦</span>
          <small className="coord">
            ZERONE
            <br />
            ONLINE JUDGE
          </small>
        </div>
        <div className="launchGo">
          <Link className="more" to="#explore">
            ZOJ 둘러보기
            <ArrowDown size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
