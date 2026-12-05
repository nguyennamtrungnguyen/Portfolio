import { HeroSection } from '@/features/hero';
import { AboutSection } from '@/features/about';
import { SkillsSection } from '@/features/skills';
import { ProjectsSection } from '@/features/projects';
import { ServicesSection } from '@/features/services';
import { ProcessSection } from '@/features/process';
import { ContactSection } from '@/features/contact';
import { Footer, Navbar } from '@/shared';
import { AppProviders } from './providers/AppProviders';

export function App() {
  return (
    <AppProviders>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0F172A] dark:text-[#E2E8F0]">
        <Navbar />
        <main id="main-content" className="flex-1">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ServicesSection />
          <ProcessSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </AppProviders>
  );
}

export default App;
