import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { AboutSection } from "@/features/about/AboutSection";
import { ContactSection } from "@/features/contact/ContactSection";
import { EducationSection } from "@/features/education/EducationSection";
import { HeroSection } from "@/features/hero/HeroSection";
import { Navbar } from "@/features/navigation/Navbar";
import { ProjectsSection } from "@/features/projects/ProjectsSection";
import { TechnicalSkills } from "@/features/skills/TechnicalSkills";

export default function Home() {
  return (
    <>
      <div className="portfolio" id="home">
        <Navbar />
        <main className="flex flex-col gap-[clamp(3rem,8cqw,6rem)]">
          <HeroSection />
          <AboutSection />
          <TechnicalSkills />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
          <ScrollReveal />
        </main>
      </div>
      <footer className="relative grid min-h-[72px] place-items-center bg-(--page) px-4 py-7 text-center text-[13px] leading-[1.4] text-(--muted) sm:py-3 sm:text-[15px] sm:leading-normal">
        <p className="text-balance wrap-anywhere">
          © 2026 Badhon Mojumder · <span className="block sm:inline">badhon-mojumder.github.io</span>
        </p>
      </footer>
    </>
  );
}
