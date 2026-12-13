import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { ProjectCard } from '../ProjectCard';
import { SectionHeader } from '../SectionHeader';

export function ProjectsSection() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <section id="projects" className="cv-section relative py-28 md:py-32 px-4">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="SELECTED WORK"
          title="Projects built to matter."
          description="Cloud infrastructure automation, self-healing Kubernetes agents, deep learning tools, and full-stack software — with source code and architecture breakdowns."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="overlay" />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.08] px-7 py-3 text-sm font-medium text-white transition-all"
          >
            <span>See all {PROJECTS.length} projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
