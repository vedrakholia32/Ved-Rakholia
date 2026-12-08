import Print from "./Print.jsx";
import Sketch from "./Sketch.jsx";
import MockScreen from "./MockScreen.jsx";
import { PROFILE, PROJECTS } from "../data.js";

export default function Hero() {
  const [first, ...rest] = PROFILE.name.split(" ");
  return (
    <header className="hero" id="top" data-scene>
      {/* far prints sit behind the name, near ones in front */}
      <Print x="44%" y="9%" w={150} r={-7} d={-12} s={-120} z={1} blur={1.2} caption="fig. 12, ridge walk">
        <Sketch kind="trail" />
      </Print>
      <Print x="70%" y="12%" w={270} r={5} d={46} s={-520} caption="fig. 03, the long way up">
        <Sketch kind="peaks" />
      </Print>
      <Print x="80%" y="56%" w={210} r={-4} d={30} s={-340} caption={`fig. 07, ${PROJECTS[1].name}`}>
        <MockScreen project={PROJECTS[1]} />
      </Print>
      <Print x="58%" y="66%" w={170} r={8} d={64} s={-640} caption="fig. 21, sunday noodles">
        <Sketch kind="bowl" />
      </Print>
      <Print x="40%" y="74%" w={170} r={-5} d={22} s={-260} z={1} caption={`fig. 01, ${PROJECTS[0].name}`}>
        <MockScreen project={PROJECTS[0]} />
      </Print>

      <div className="hero-txt">
        <p className="kicker layer" style={{ "--d": 6, "--s": -80 }}>
          <i /> {PROFILE.role} · open to work
        </p>
        <h1>
          <span className="layer" style={{ "--d": 10, "--s": -160 }}>{first}</span>
          <em className="layer" style={{ "--d": -16, "--s": -60 }}>{rest.join(" ")}</em>
        </h1>
        <p className="role layer" style={{ "--d": 4, "--s": -220 }}>
          I design and ship software end to end: React and TypeScript in the browser, Node and Postgres
          behind it, tests and CI around all of it. Off the clock I hike, shoot film and cook. Some of that
          is pinned up here.
        </p>
      </div>
      <p className="hint">Drag the prints around · scroll to develop the roll ↓</p>
    </header>
  );
}
