import { PROJECTS, SKILLS } from "../data.js";

export default function Toolbox({ selected, onSelect }) {
  const hits = selected ? PROJECTS.map((p, i) => [p, i]).filter(([p]) => p.tags.includes(selected)) : [];

  return (
    <section className="skills" id="skills" data-scene>
      <div className="skills-head">
        <h2>The <em>toolbox</em></h2>
        <p>Pick a tool to see where I've used it. The matching tags light up on the prints above.</p>
      </div>
      <div className="labels">
        {SKILLS.map((s, i) => (
          <span key={s} className="layer" style={{ "--d": 10 + (i % 4) * 12, "--s": -40 - (i % 3) * 60 }}>
            <button
              className="label"
              type="button"
              aria-pressed={s === selected}
              style={{ "--r": `${((i * 37) % 9) - 4}deg` }}
              onClick={() => onSelect(s === selected ? null : s)}
            >
              {s}
            </button>
          </span>
        ))}
      </div>
      <p className="used" aria-live="polite">
        {!selected && "Nothing picked yet."}
        {selected && hits.length > 0 && (
          <>
            <b>{selected}</b> shows up in{" "}
            {hits.map(([p, i], k) => (
              <span key={p.name}>
                {k > 0 && (k === hits.length - 1 ? " and " : ", ")}
                <a href={`#p${i}`}>{p.name}</a>
              </span>
            ))}
            .
          </>
        )}
        {selected && hits.length === 0 && <><b>{selected}</b> is part of my day-to-day toolkit.</>}
      </p>
    </section>
  );
}
