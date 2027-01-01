import { useEffect, useState } from 'react';
import { PROJECTS } from '../data';
import type { Project } from '../types';
import { ExternalLink, Github, X } from 'lucide-react';
import Reveal from './Reveal';

type Category = 'All' | 'Website' | 'Webapp' | 'Mobile' | 'AI';
const CATEGORIES: Category[] = ['All', 'Website', 'Webapp', 'Mobile', 'AI'];

export default function Projects() {
  const [filter, setFilter] = useState<Category>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS.filter((p) => filter === 'All' || p.category === filter);

  useEffect(() => {
    if (!selectedProject) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative border-t border-hairline">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16 py-20 sm:py-28">
        <Reveal>
          <p className="eyebrow text-teal/70">Featured work</p>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-8">
            <h2 className="font-display font-light leading-[1.05] text-[clamp(2.4rem,6.5vw,4.8rem)] text-ink">
              Recent projects. <em className="italic text-teal">Selected work.</em>
            </h2>
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-text-secondary">
              A selection of web applications, APIs, mobile apps, and tools I have built.
            </p>
          </div>
        </Reveal>

        {/* Category filters */}
        <Reveal delay={100}>
          <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`rounded-full border px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 cursor-pointer ${
                  filter === cat
                    ? 'bg-teal text-cream border-teal'
                    : 'bg-transparent text-teal border-teal/35 hover:border-teal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Index — every work at a glance, tap to jump to it */}
        <Reveal delay={150}>
          <nav aria-label="Project index" className="mt-10 border-t border-hairline">
            {PROJECTS.map((project, i) => (
              <a
                key={project.id}
                href={`#project-${project.id}`}
                className="group flex items-baseline gap-4 border-b border-hairline py-3.5 sm:gap-6"
              >
                <span className="eyebrow shrink-0 text-teal/60">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-xl font-normal text-ink transition-colors group-hover:text-teal sm:text-2xl">
                  {project.title}
                </span>
                <span className="eyebrow ml-auto shrink-0 text-text-secondary">{project.category}</span>
              </a>
            ))}
          </nav>
        </Reveal>

        {/* Editorial numbered rows */}
        <div key={filter} className="mt-6">
          {filteredProjects.map((project) => {
            const index = PROJECTS.indexOf(project);
            const flip = index % 2 === 1;
            return (
              <article key={project.id} id={`project-${project.id}`} className="fade-in scroll-mt-24 border-t border-hairline py-12 sm:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  {/* Numeral + image */}
                  <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                    <div className="flex items-start gap-5 sm:gap-8">
                      <span
                        aria-hidden="true"
                        className="hidden sm:block font-display font-light leading-[0.85] text-[clamp(3.5rem,6vw,5.5rem)] text-teal/25 select-none"
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`View details for ${project.title}`}
                        className="group relative block flex-1 overflow-hidden rounded-xl border border-hairline bg-surface-card cursor-pointer text-left"
                      >
                        <span className="block aspect-[16/10] overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </span>
                        <span className="flex items-baseline justify-between gap-4 border-t border-hairline bg-cream px-5 py-4">
                          <span className="font-display text-lg font-normal leading-tight text-ink sm:text-xl">
                            {String(index + 1).padStart(2, '0')} — {project.title}
                          </span>
                          <span className="eyebrow shrink-0 text-teal/70">{project.category}</span>
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Text */}
                  <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
                    <p className="eyebrow text-teal/70">
                      <span className="sm:hidden">{String(index + 1).padStart(2, '0')} — </span>
                      {project.category}
                    </p>
                    <h3 className="mt-4 font-display font-normal leading-[1.12] text-[clamp(1.7rem,3.4vw,2.6rem)] text-ink">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left cursor-pointer hover:text-teal transition-colors"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="mt-4 text-[0.95rem] leading-relaxed text-text-secondary">
                      {project.description}
                    </p>
                    <p className="eyebrow mt-6 text-text-secondary leading-loose">
                      {project.techStack.join('  ·  ')}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-hairline pt-6">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-teal underline underline-offset-8 decoration-teal/40 hover:decoration-teal cursor-pointer"
                      >
                        View details
                      </button>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub`}
                        className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-text-secondary hover:text-teal transition-colors"
                      >
                        <Github size={15} aria-hidden="true" /> Code
                      </a>
                      {project.projectUrl && (
                        <a
                          href={project.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live site`}
                          className="inline-flex items-center gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-text-secondary hover:text-teal transition-colors"
                        >
                          <ExternalLink size={15} aria-hidden="true" /> Live
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
          <div className="border-t border-hairline" />
        </div>
      </div>

      {/* Project details modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-teal-ink/70 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={(e) => e.stopPropagation()}
            className="modal-in relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-cream border border-hairline text-left"
          >
            <div className="flex items-start justify-between gap-6 px-6 sm:px-9 pt-7 pb-6 border-b border-hairline">
              <div>
                <p className="eyebrow text-teal/70">{selectedProject.category} project</p>
                <h3 className="mt-3 font-display font-normal leading-[1.12] text-3xl text-ink">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="shrink-0 rounded-full border border-teal/30 p-2.5 text-teal hover:bg-teal hover:text-cream transition-colors cursor-pointer"
              >
                <X size={17} />
              </button>
            </div>

            <div className="px-6 sm:px-9 py-7 space-y-7">
              <p className="font-display font-light text-xl leading-relaxed text-ink">
                {selectedProject.description}
              </p>

              {selectedProject.details.length > 0 && (
                <div>
                  <h4 className="eyebrow text-text-secondary">Key highlights</h4>
                  <ul className="mt-4">
                    {selectedProject.details.map((detail, i) => (
                      <li key={i} className="flex gap-4 border-t border-hairline py-4 text-sm leading-relaxed text-text-secondary">
                        <span aria-hidden="true" className="eyebrow pt-0.5 text-teal/60 shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="eyebrow text-text-secondary">Technologies used</h4>
                <p className="eyebrow mt-3 text-teal leading-loose">
                  {selectedProject.techStack.join('  ·  ')}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 border-t border-hairline pt-7">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-teal !px-6 !py-3"
                >
                  <Github size={15} aria-hidden="true" />
                  <span className="btn-label">View on GitHub</span>
                </a>
                {selectedProject.projectUrl && (
                  <a
                    href={selectedProject.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn !px-6 !py-3 border border-teal/40 text-teal hover:border-teal bg-transparent"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    <span className="btn-label">View project</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
