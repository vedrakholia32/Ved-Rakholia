import { useState } from "react";
import useParallax from "./useParallax.js";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import FilmStrip from "./components/FilmStrip.jsx";
import Work from "./components/Work.jsx";
import Toolbox from "./components/Toolbox.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  useParallax();
  // The skill picked in the toolbox; matching tags light up in Work.
  const [skill, setSkill] = useState(null);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <About />
        <FilmStrip />
        <Work highlight={skill} />
        <Toolbox selected={skill} onSelect={setSkill} />
      </main>
      <Contact />
    </>
  );
}
