import About from "./components/About";
import Contacts from "./components/Contacts";
import Experience from "./components/Experience";
import Navbar from "./components/Navbar";
import Presentation from "./components/Presentation";
import Projects from "./components/Projects";
import SkillsAndEducation from "./components/SkillsAndEducation";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

function App() {
  useSmoothScroll();

  return (
    <div className="grain min-h-screen bg-ink text-fg">
      <a
        href="#sobre"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <Navbar />
      <main>
        <Presentation />
        <About />
        <Experience />
        <Projects />
        <SkillsAndEducation />
      </main>
      <Contacts />
    </div>
  );
}

export default App;
