import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { SkillsSection } from "@/components/skills-section";
import { ProjectsSection } from "@/components/projects-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Subtle scanline overlay - CSS only */}
      <div className="scanlines pointer-events-none fixed inset-0 z-50 opacity-[0.02]" />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <div id="about">
        <HeroSection />
      </div>

      <div id="skills">
        <SkillsSection />
      </div>

      <div id="projects">
        <ProjectsSection />
      </div>

      <div id="contact">
        <ContactSection />
      </div>

      <Footer />
    </main>
  );
}
