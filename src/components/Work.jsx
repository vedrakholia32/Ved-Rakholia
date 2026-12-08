import { PROJECTS } from "../data.js";
import MockScreen from "./MockScreen.jsx";

export default function Work({ highlight }) {
  return (
    <section id="work" className="work">
      <header className="work-head">
        <h2>Selected <em>prints</em></h2>
        <p>Four projects, each the problem, what I built and how it went.</p>
      </header>
      {PROJECTS.map((p, i) => (
        <article key={p.name} id={`p${i}`} className={`proj${i % 2 ? " flip" : ""}`} data-scene>
          <span className="num layer" style={{ "--s": 260, "--d": -10 }} aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="proj-print layer" style={{ "--s": -60, "--d": 18 }}>
            <div className="tilt" style={{ "--tc": p.color }}>
              <span className="tape" />
              <div className="bar"><i /><i /><i /><span>{p.url}</span></div>
              <div className="screen"><MockScreen project={p} /></div>
            </div>
          </div>
          <div className="proj-txt layer" style={{ "--s": -150, "--d": 6 }}>
            <span className="tag-n">Print {i + 1} of {PROJECTS.length}</span>
            <h3>{p.name}</h3>
            <p>{p.summary}</p>
            <dl>
              <dt>Problem</dt><dd>{p.problem}</dd>
              <dt>Built</dt><dd>{p.built}</dd>
              <dt>Result</dt><dd>{p.result}</dd>
            </dl>
            <div className="tags">
              {p.tags.map((t) => (
                <span key={t} className={`tag${t === highlight ? " hit" : ""}`}>{t}</span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
