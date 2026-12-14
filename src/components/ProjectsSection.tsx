import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, ExternalLink, Maximize2, Terminal } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ProjectDetailModal } from './ProjectDetailModal';

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="relative border-b border-white/[0.08] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-10 md:flex-row md:items-end"
        >
          <div>
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[#60A5FA] uppercase">
              03 // Selected Projects
            </p>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.025em] text-[#F4F6FA] sm:text-5xl lg:text-6xl">
              Engineered Works.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA3B4]">
            Real applications and team builds documented directly from source code, verified
            deployments, and academic showcase presentations.
          </p>
        </motion.div>

        {/* Project Showcase Stack */}
        <div className="space-y-24 lg:space-y-32">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12"
              >
                {/* Visual Preview Column */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  {project.screenshotUrl ? (
                    <div className="group relative overflow-hidden border border-white/12 bg-[#0D1017]">
                      {/* Minimal Browser Frame Chrome */}
                      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0B0D12] px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-white/20" />
                          <span className="h-2 w-2 rounded-full bg-white/20" />
                          <span className="h-2 w-2 rounded-full bg-[#3B82F6]/70" />
                        </div>
                        <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#646D80] uppercase">
                          {project.liveUrl ? 'live-deployment' : 'repository-preview'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-label={`Inspect ${project.title} details`}
                          className="inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-wider text-[#9CA3B4] uppercase transition-colors hover:text-[#60A5FA]"
                        >
                          <Maximize2 className="h-3 w-3" />
                          <span className="hidden sm:inline">Expand</span>
                        </button>
                      </div>

                      {/* Genuine Screenshot */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07080B]">
                        <img
                          src={project.screenshotUrl}
                          alt={project.screenshotAlt || project.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080B]/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />
                      </div>

                      {project.previewNote && (
                        <div className="border-t border-white/[0.08] bg-[#090B10] px-4 py-2.5">
                          <p className="font-mono-tech text-[11px] leading-relaxed text-[#9CA3B4]">
                            {project.previewNote}
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Informational Team Dossier Card for Zero Day (no fake screenshot) */
                    <div className="glass-editorial relative overflow-hidden p-7 sm:p-10">
                      <div
                        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#3B82F6]/10 blur-3xl"
                        aria-hidden="true"
                      />
                      <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                        <div className="flex items-center gap-3">
                          <Terminal className="h-4 w-4 text-[#60A5FA]" />
                          <span className="font-mono-tech text-xs tracking-[0.16em] text-[#D4D8E0] uppercase">
                            Project Dossier // Team Build
                          </span>
                        </div>
                        <span className="border border-white/12 px-2.5 py-0.5 font-mono-tech text-[10px] text-[#9CA3B4] uppercase">
                          Informational
                        </span>
                      </div>

                      <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="border border-white/[0.08] bg-[#07080B]/70 p-5">
                          <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#646D80] uppercase">
                            Documented Role
                          </p>
                          <p className="mt-2 font-display text-lg font-semibold text-[#F4F6FA]">
                            Key Contributor &amp; Technical Presenter
                          </p>
                        </div>
                        <div className="border border-white/[0.08] bg-[#07080B]/70 p-5">
                          <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#646D80] uppercase">
                            Domain
                          </p>
                          <p className="mt-2 font-display text-lg font-semibold text-[#F4F6FA]">
                            Python Predictive Modelling
                          </p>
                        </div>
                      </div>

                      {project.highlights && (
                        <div className="mt-6 space-y-3 border-t border-white/[0.08] pt-6">
                          {project.highlights.map((item) => (
                            <div
                              key={item}
                              className="flex items-center gap-3 text-sm font-medium text-[#D4D8E0]"
                            >
                              <Award className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {project.previewNote && (
                        <p className="mt-6 border-t border-white/[0.08] pt-4 font-mono-tech text-[11px] leading-relaxed text-[#646D80]">
                          {project.previewNote}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`flex flex-col justify-between lg:col-span-5 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-tech text-xs text-[#60A5FA]">
                        {project.index}
                      </span>
                      <span className="h-px w-5 bg-white/15" aria-hidden="true" />
                      <span
                        className={`border px-2.5 py-0.5 font-mono-tech text-[10px] tracking-[0.12em] uppercase ${
                          project.statusTone === 'live'
                            ? 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300'
                            : project.statusTone === 'active'
                              ? 'border-[#3B82F6]/40 bg-[#3B82F6]/10 text-[#60A5FA]'
                              : 'border-white/15 bg-white/[0.03] text-[#D4D8E0]'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F6FA] sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-serif-accent text-xl text-[#9CA3B4] italic">
                      {project.subtitle}
                    </p>

                    <p className="mt-5 text-sm leading-relaxed text-[#D4D8E0] sm:text-base">
                      {project.overview}
                    </p>

                    <div className="mt-5 border-l-2 border-[#3B82F6]/60 pl-4">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#646D80] uppercase">
                        Problem Addressed
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[#9CA3B4]">
                        {project.problem}
                      </p>
                    </div>

                    <div className="mt-5">
                      <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#646D80] uppercase">
                        Role &amp; Contribution
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#F4F6FA]">{project.role}</p>
                    </div>

                    {/* Tech stack */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/10 bg-white/[0.025] px-2.5 py-1 font-mono-tech text-[11px] text-[#D4D8E0]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.03] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#F4F6FA] uppercase transition-colors hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/10"
                    >
                      <span>Project Breakdown</span>
                      <Maximize2 className="h-3.5 w-3.5 text-[#60A5FA]" />
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-white/12 px-4 py-2.5 font-mono-tech text-xs text-[#D4D8E0] transition-colors hover:border-white/35 hover:text-white"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#3B82F6] bg-[#3B82F6] px-4 py-2.5 font-mono-tech text-xs font-medium text-white transition-colors hover:bg-[#2563EB]"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Individual Project Detail Modal */}
      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
