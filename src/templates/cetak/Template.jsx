/* Template: Cetak. A risograph print shop as a portfolio.

   This file only puts the page together. Each part lives in its own file:
     sections/   Nav, Hero, Work, About, Skills, Experience, Contact, Footer
     parts.jsx   pieces several sections share (big print headings, tags, bands)
     labels.js   the template's own words, Indonesian and English
     motion.js   all animation
     template.css  all styling, in the same order as the sections
   To drop a section, remove its line below; to move one, move its line. */
import "./template.css";
import { Skip, Site } from "../../kit";
import useCetakMotion from "./motion.js";
import Nav from "./sections/Nav.jsx";
import Hero from "./sections/Hero.jsx";
import Work from "./sections/Work.jsx";
import About from "./sections/About.jsx";
import Skills from "./sections/Skills.jsx";
import Experience from "./sections/Experience.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";

const navHeight = () => document.getElementById("nav")?.offsetHeight || 64;

function Page() {
  useCetakMotion();
  return (
    <div className="k-page">
      <Skip />
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function Cetak() {
  return <Site anchorOffset={navHeight}><Page /></Site>;
}
