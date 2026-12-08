export default function About() {
  return (
    <section className="about" id="story" data-scene>
      <p className="big layer" style={{ "--s": -90 }}>
        I build the kind of software <em>I'd want to use.</em> Talk to the people who'll use it, ship something
        small, then make it better every week.
      </p>
      <div className="facts">
        <div className="layer" style={{ "--s": -40, "--d": 8 }}><b>6+</b><span>years writing code</span></div>
        <div className="layer" style={{ "--s": -140, "--d": 16 }}><b>20+</b><span>projects shipped</span></div>
        <div className="layer" style={{ "--s": -240, "--d": 24 }}><b>3</b><span>open-source libraries</span></div>
      </div>
      <p className="note">Sample content: replace the name, story, numbers and projects in src/data.js.</p>
    </section>
  );
}
