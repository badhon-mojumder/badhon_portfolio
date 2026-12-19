import { AboutSection } from "@/features/about/AboutSection";
import { HeroSection } from "@/features/hero/HeroSection";
import { Navbar } from "@/features/navigation/Navbar";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { TechnicalSkills } from "@/features/skills/TechnicalSkills";

export default function Home() {
  return (
    <div className="portfolio" id="home">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <TechnicalSkills />
        <ProjectsSection />
      </main>
    </div>
  );
}
