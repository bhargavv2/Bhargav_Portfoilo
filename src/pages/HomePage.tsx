import { TechMarquee } from '../components/TechMarquee';
import { CertificationsSection } from '../components/sections/CertificationsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { EducationSection } from '../components/sections/EducationSection';
import { ExperienceSection } from '../components/sections/ExperienceSection';
import { FeaturedSection } from '../components/sections/FeaturedSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <TechMarquee />
      <ExperienceSection />
      <ProjectsSection />
      <FeaturedSection />
      <SkillsSection />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
    </main>
  );
}
