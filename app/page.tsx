import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Expertise from "../components/sections/Expertise";
import Experience from "../components/sections/Experience";
import Projects from "../components/sections/Projects";
import Education from "../components/sections/Education";
import Resumes from "../components/sections/Resumes";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Expertise />
      <Experience />
      <Projects />
      <Education />
      <Resumes />
    </main>
  );
}
