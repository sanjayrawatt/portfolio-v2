import { Achievements } from "./components/Achievements";
import { CaseStudy } from "./components/CaseStudy";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Highlights } from "./components/Highlights";
import { Nav } from "./components/Nav";
import { Projects } from "./components/Projects";
import { Showcase } from "./components/Showcase";
import { TechStack } from "./components/TechStack";

export function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-white px-4 py-2 font-semibold text-black focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <div id="top" />
        <div className="bg-stage">
          <Hero />
          <Showcase />
        </div>
        <Experience />
        <CaseStudy />
        <Highlights />
        <Achievements />
        <TechStack />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
