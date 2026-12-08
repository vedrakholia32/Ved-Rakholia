import { useEffect } from "react";

/*
  One animation loop drives every parallax effect through CSS variables:
  - --mx, --my on <html>: smoothed pointer position, -1..1
  - --p on each [data-scene]: 0 when the scene is centred in the viewport,
    positive once it has scrolled past (one unit = one viewport height)
  - --pin on each [data-pin]: 0..1 progress through a pinned section, whose
    [data-track] child scrolls sideways by --shift px
  CSS (see .layer in styles.css) turns these into transforms.
*/
export default function useParallax() {
  useEffect(() => {
    const root = document.documentElement;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scenes = [...document.querySelectorAll("[data-scene]")];
    const pins = [...document.querySelectorAll("[data-pin]")];
    let tx = 0, ty = 0, mx = 0, my = 0, raf = 0;

    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = (e.clientY / innerHeight) * 2 - 1;
    };

    const layout = () => {
      for (const el of pins) {
        const track = el.querySelector("[data-track]");
        const shift = Math.max(0, track.scrollWidth - innerWidth);
        el.style.setProperty("--shift", shift);
        el.style.height = `${shift + innerHeight}px`;
      }
    };

    const tick = () => {
      const vh = innerHeight;
      if (!still) {
        mx += (tx - mx) * 0.07;
        my += (ty - my) * 0.07;
        root.style.setProperty("--mx", mx.toFixed(4));
        root.style.setProperty("--my", my.toFixed(4));
        for (const el of scenes) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -vh || r.top > 2 * vh) continue;
          el.style.setProperty("--p", ((vh / 2 - (r.top + r.height / 2)) / vh).toFixed(4));
        }
      }
      for (const el of pins) {
        const r = el.getBoundingClientRect();
        const span = r.height - vh;
        el.style.setProperty("--pin", (span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0).toFixed(4));
      }
      raf = requestAnimationFrame(tick);
    };

    layout();
    const ro = new ResizeObserver(layout);
    pins.forEach((el) => ro.observe(el.querySelector("[data-track]")));
    addEventListener("resize", layout);
    addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("resize", layout);
      removeEventListener("pointermove", onMove);
    };
  }, []);
}
