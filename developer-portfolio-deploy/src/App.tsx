import { PortfolioMotionConfig } from './components/motion/MotionPrimitives';
import { CustomCursor } from './components/ui/CustomCursor';
import { FloatingNavbar } from './components/ui/FloatingNavbar';
import { PageLoader } from './components/ui/PageLoader';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { TechStackMarquee } from './components/sections/TechStackMarquee';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ExperienceTimeline } from './components/sections/ExperienceTimeline';
import { ContactFooterSection } from './components/sections/ContactFooterSection';

export default function App() {
  return (
    <PortfolioMotionConfig>
      <div className="relative min-h-screen bg-[#09090B] text-zinc-100 selection:bg-indigo-500/30 selection:text-indigo-200">
        {/* Global Grain Texture Overlay */}
        <div
          aria-hidden="true"
          className="bg-noise pointer-events-none fixed inset-0 z-[70] opacity-[0.04]"
        />

        <PageLoader />
        <CustomCursor />
        <FloatingNavbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <TechStackMarquee />
          <ProjectsSection />
          <ExperienceTimeline />
        </main>

        <ContactFooterSection />
      </div>
    </PortfolioMotionConfig>
  );
}
