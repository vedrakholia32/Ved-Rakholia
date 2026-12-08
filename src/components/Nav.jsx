import { useEffect, useState } from "react";
import { PROFILE } from "../data.js";

const LINKS = [
  ["#story", "Story"],
  ["#work", "Work"],
  ["#skills", "Toolbox"],
  ["#contact", "Contact"],
];
const FRAMES = 24;

export default function Nav() {
  // Scroll progress shown as a frame counter, like the window on a film camera.
  const [frame, setFrame] = useState(1);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setFrame(1 + Math.round((max > 0 ? scrollY / max : 0) * (FRAMES - 1)));
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  return (
    <nav aria-label="Main">
      <a className="me" href="#top">{PROFILE.name}</a>
      <ul>
        {LINKS.map(([href, label]) => (
          <li key={href}><a href={href}>{label}</a></li>
        ))}
      </ul>
      <span className="counter" aria-hidden="true">
        FR {String(frame).padStart(2, "0")}<span>/{FRAMES}</span>
      </span>
    </nav>
  );
}
