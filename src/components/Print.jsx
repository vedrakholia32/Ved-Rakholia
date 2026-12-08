import { useRef } from "react";

/*
  A photo print floating at some depth. Props:
  d: how far it follows the mouse (px), s: how fast it moves on scroll (px per viewport),
  r: tilt in degrees. Mouse users can drag it around.
*/
export default function Print({ d = 20, s = -200, r = 0, w = 200, x, y, z = 3, blur = 0, caption, children }) {
  const el = useRef(null);
  const drag = useRef(null);

  const down = (e) => {
    if (e.pointerType === "touch") return;
    const cur = drag.current?.pos ?? [0, 0];
    drag.current = { start: [e.clientX - cur[0], e.clientY - cur[1]], pos: cur };
    e.currentTarget.setPointerCapture(e.pointerId);
    el.current.classList.add("lift");
  };
  const move = (e) => {
    if (!drag.current?.start) return;
    const pos = [e.clientX - drag.current.start[0], e.clientY - drag.current.start[1]];
    drag.current.pos = pos;
    el.current.style.setProperty("--dx", `${pos[0]}px`);
    el.current.style.setProperty("--dy", `${pos[1]}px`);
  };
  const up = () => {
    if (drag.current) drag.current.start = null;
    el.current.classList.remove("lift");
  };

  return (
    <div
      className="layer float"
      style={{ "--d": d, "--s": s, left: x, top: y, zIndex: z, "--w": w, filter: blur ? `blur(${blur}px)` : undefined }}
    >
      <figure
        ref={el}
        className="print"
        style={{ "--r": `${r}deg` }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        <div className="photo">{children}</div>
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
    </div>
  );
}
