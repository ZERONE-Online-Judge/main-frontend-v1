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
      hero = el.closest(".launch"),
      rotateButton = rotate.current,
      dotButton = dot.current,
      surface = canvas.current;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let limited =
      navigator.hardwareConcurrency <= 2 || navigator.deviceMemory <= 2;
    let visible = !window.IntersectionObserver,
      frame = 0,
      scene,
      generation = 0;
    let last = 0,
      previous = 0,
      samples = 0,
      slow = 0;
    let tx = 0,
      ty = 0,
      x = 0,
      y = 0,
      twirl = -4000,
      playing = false;
    let spinAnimation;

    function move(event) {
      if (!visible || !scene || playing) return;
      const r = root.getBoundingClientRect();
      tx = Math.max(
        -1,
        Math.min(1, (2 * (event.clientX - r.left)) / r.width - 1),
      );
      ty = Math.max(
        -1,
        Math.min(1, (2 * (event.clientY - r.top)) / r.height - 1),
      );
    }
    function reset() {
      tx = ty = 0;
    }
    function turn() {
      if (preference.matches) return;
      if (scene) {
        if (performance.now() - twirl > 1100) twirl = performance.now();
      } else if (spinAnimation?.playState !== "running") {
        spinAnimation = el
          .querySelector(".mono-word i")
          .animate?.(
            [{ transform: "rotateY(0deg)" }, { transform: "rotateY(360deg)" }],
            { duration: 720, easing: "ease-in-out" },
          );
      }
    }
    function schedule() {
      cancelAnimationFrame(frame);
      previous = samples = slow = 0;
      const paused = document.hidden || !visible;
      hero.toggleAttribute("data-paused", paused);
      if (!paused && scene) frame = requestAnimationFrame(animate);
    }
    function fallback() {
      limited = true;
      chooseMotion();
    }
    function animate(now) {
      // Measure real frame intervals before applying the logo's render cap.
      if (previous && now - previous > 32) slow++;
      previous = now;
      if (++samples === 24) {
        if (slow >= 9) return fallback();
        samples = slow = 0;
      }
      if (now - last >= 24) {
        playing = dotButton.dataset.playing === "true";
        last = now;
        const t = now * 0.001;
        x += (tx - x) * 0.09;
        y += (ty - y) * 0.09;
        const v = Math.min(1, Math.max(0, (now - twirl) / 1100)),
          spin = v === 1 ? 0 : v * v * (3 - 2 * v);
        const scroll = Math.min(1, scrollY / 760);
        const ax = -y * 0.14 + scroll * 0.395 + Math.sin(t * 0.68) * 0.028,
          ay = x * 0.235 + Math.sin(t * 0.83) * 0.062;
        const point = scene.paint(ax, ay, spin, !playing);
        dotButton.style.left = (1 + point.x) * 50 + "%";
        dotButton.style.top = (1 - point.y) * 50 + "%";
        root.style.setProperty("--dx", (x * 14).toFixed(1) + "px");
        root.style.setProperty("--dy", (y * 9 + scroll * 42).toFixed(1) + "px");
        if (playing) return;
      }
      frame = requestAnimationFrame(animate);
    }
    function clearScene() {
      generation++;
      cancelAnimationFrame(frame);
      spinAnimation?.cancel();
      scene?.dispose();
      scene = undefined;
      el.classList.remove("loaded");
      root.style.removeProperty("--dx");
      root.style.removeProperty("--dy");
      dotButton.style.left = dotButton.style.top = "";
    }
    function chooseMotion() {
      clearScene();
      rotateButton.disabled = preference.matches;
      hero.dataset.motion = preference.matches ? "reduced" : "light";
      if (preference.matches || limited) return;
      const test = document.createElement("canvas");
      const gl = test.getContext("webgl2", {
        failIfMajorPerformanceCaveat: true,
      });
      if (!gl) return;
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      const soft =
        ext &&
        /swiftshader|llvmpipe|software rasterizer|basic render/i.test(
          gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
        );
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      if (soft) return;
      const attempt = generation;
      import("./type3d")
        .then(({ create }) => {
          if (attempt !== generation) return;
          scene = create(surface, theme);
          spinAnimation?.cancel();
          el.classList.add("loaded");
          hero.dataset.motion = "full";
          schedule();
        })
        .catch(() => {
          if (attempt === generation) fallback();
        });
    }
    const observer =
      window.IntersectionObserver &&
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        schedule();
      });
    observer?.observe(root);
    const game = new MutationObserver(schedule);
    game.observe(dotButton, {
      attributes: true,
      attributeFilter: ["data-playing"],
    });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", schedule);
    rotateButton.addEventListener("click", turn);
    surface.addEventListener("webglcontextlost", fallback);
    preference.addEventListener?.("change", chooseMotion);
    chooseMotion();
    return () => {
      observer?.disconnect();
      game.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", schedule);
      rotateButton.removeEventListener("click", turn);
      surface.removeEventListener("webglcontextlost", fallback);
      preference.removeEventListener?.("change", chooseMotion);
      clearScene();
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
  return (
    <section className="launch">
      <div className="aurora" />
      <div className="wrap launchWrap">
        <div className="launchHead">
          <span>ZOJ</span>
          <h1>
            모두를 위한 <span>알고리즘 플랫폼</span>
          </h1>
          <p>다양한 문제를 풀고, 직접 만든 문제로 대회도 열어 보세요.</p>
        </div>
        <div className="universe" data-nosnippet="">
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
          <small className="coord">ZOJ</small>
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
