import { About } from "./components/About";
import { ExperienceSection } from "./components/ExperienceSection";
import { Header } from "./components/Header";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { useActiveSection } from "./hooks/useActiveSection";
import { useSpotlight } from "./hooks/useSpotlight";

export default function App() {
  const active = useActiveSection();
  const spotlight = useSpotlight();

  return (
    <div className="page" ref={spotlight}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="layout">
        <Header active={active} />
        <main id="content">
          <About />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
        </main>
      </div>
    </div>
  );
}
