import { useEffect, useState } from "react";
import { PROFILE } from "../data.js";

export default function Contact() {
  const [label, setLabel] = useState("Copy email");

  useEffect(() => {
    if (label === "Copy email") return;
    const id = setTimeout(() => setLabel("Copy email"), 2000);
    return () => clearTimeout(id);
  }, [label]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setLabel("Copied!");
    } catch {
      setLabel("Select it above");
    }
  };

  return (
    <footer className="contact" id="contact" data-scene>
      <div className="safelight layer" style={{ "--d": -40, "--s": 120 }} aria-hidden="true" />
      <h2 className="develop" data-scene>
        <span>Let's make</span> <em>something good.</em>
      </h2>
      <p>
        I'm looking for a team that cares about the people using its product. If that's you, or you just want to
        talk shop, write to me.
      </p>
      <div className="mail">
        <code>{PROFILE.email}</code>
        <div className="row">
          <button className="btn p" type="button" onClick={copy}>{label}</button>
          <a className="btn g" href={PROFILE.github}>GitHub</a>
          <a className="btn g" href={PROFILE.linkedin}>LinkedIn</a>
        </div>
      </div>
      <div className="foot">
        <span>© 2026 {PROFILE.name}. Developed by hand, no templates.</span>
        <a href="#top">Rewind to top ↑</a>
      </div>
    </footer>
  );
}
