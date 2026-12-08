import { About } from "./components/About";
import { ExperienceSection } from "./components/ExperienceSection";
import { Header } from "./components/Header";
import { ProjectsSection } from "./components/ProjectsSection";
import { SkillsSection } from "./components/SkillsSection";
import { useActiveSection } from "./hooks/useActiveSection";
import { useSpotlight } from "./hooks/useSpotlight";
import { useLang } from "./i18n/context";
import { messages } from "./i18n/messages";

export default function App() {
  const active = useActiveSection();
  const spotlight = useSpotlight();
  const { t } = useLang();

  return (
    <div className="page" ref={spotlight}>
      <a className="skip" href="#content">
        {t(messages.skip)}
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
