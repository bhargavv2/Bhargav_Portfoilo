import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '../data/projects';

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <main className="min-h-screen pt-28 pb-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </Link>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-500">
            <span className="h-px w-5 bg-zinc-700" aria-hidden="true" />
            <span>PROJECT ARCHIVE</span>
          </div>
          <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-tight text-white">
            All projects, with the context behind them.
          </h1>
          <p className="mt-4 text-base md:text-lg text-zinc-400">
            Every cloud automation pipeline, AI system, full-stack application, and low-level computer architecture build across GitHub and local repositories.
          </p>
        </div>

        {/* Category Filters + Dynamic Count */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/10">
          <div className="flex flex-wrap gap-2">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                    active
                      ? 'text-black'
                      : 'border border-white/10 bg-white/[0.03] text-zinc-400 hover:text-white hover:border-white/25'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs tracking-[0.16em] text-zinc-500">
            {filteredProjects.length} {filteredProjects.length === 1 ? 'PROJECT' : 'PROJECTS'} SHOWN
          </span>
        </div>

        {/* 3-Column Archive Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="archive" />
          ))}
        </div>
      </div>
    </main>
  );
}
