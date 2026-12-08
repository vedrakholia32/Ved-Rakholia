import { TIMELINE } from "../data.js";

// Pinned section: scrolling down moves the strip sideways.
export default function FilmStrip() {
  return (
    <section className="strip" id="roll" data-pin aria-label="Timeline">
      <div className="strip-view">
        <div className="strip-track" data-track>
          <div className="strip-intro">
            <h2>The roll<br /><em>so far</em></h2>
            <p>Five frames from bill-splitting scripts to building whole products.</p>
          </div>
          <ol className="film">
            {TIMELINE.map((t, i) => (
              <li key={t.year + t.title}>
                <span className="edge">ROLL 01 · {String(i * 4 + 1).padStart(2, "0")}A</span>
                <span className="yr">{t.year}</span>
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
