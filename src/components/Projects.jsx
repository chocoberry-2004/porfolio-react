import { useState } from 'react'
import { ExternalLink, FolderGit2 } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import Reveal from './Reveal'
import SocialIcon from './SocialIcon'

const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'react', label: 'React' },
  { id: 'php', label: 'Laravel & PHP' },
]

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true
  const stack = project.tech.join(' ').toLowerCase()
  if (filterId === 'react') return stack.includes('react')
  if (filterId === 'php') return stack.includes('php') || stack.includes('laravel')
  return true
}

function isValidUrl(url) {
  return Boolean(url && url !== '#')
}

export default function Projects() {
  const { projects } = portfolioData
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleProjects = projects.filter((project) =>
    matchesFilter(project, activeFilter),
  )

  return (
    <section
      id="projects"
      className="border-t border-slate-200/80 py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              03 / Featured Work
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Selected Projects
            </h2>
          </div>

          <div
            className="glass-card inline-flex rounded-xl border p-1"
            role="tablist"
            aria-label="Filter projects by technology"
          >
            {filters.map((filter) => {
              const active = activeFilter === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project, idx) => {
            const hasLive = isValidUrl(project.liveUrl)
            const hasRepo = isValidUrl(project.repoUrl)

            return (
              <Reveal key={`${activeFilter}-${project.title}`} delay={idx * 90}>
                <article className="glass-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10">
                  <div>
                    {/* Browser-style preview frame */}
                    <div className="border-b border-slate-200/80 bg-slate-100/80 dark:border-slate-800 dark:bg-slate-950/60">
                      <div className="flex items-center justify-between px-4 py-2.5">
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80 transition-transform duration-200 group-hover:scale-110" />
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80 transition-transform duration-200 delay-75 group-hover:scale-110" />
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80 transition-transform duration-200 delay-150 group-hover:scale-110" />
                        </div>
                        {project.featured && (
                          <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                            Featured
                          </span>
                        )}
                      </div>

                      {project.image ? (
                        <div className="relative h-52 overflow-hidden bg-slate-200 dark:bg-slate-800">
                          <img
                            src={project.image}
                            alt={`${project.title} preview`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                          <div
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </div>
                      ) : (
                        <div
                          className={`flex h-52 flex-col items-center justify-center gap-3 bg-gradient-to-br ${project.accent} p-6 text-white`}
                        >
                          <FolderGit2 className="h-10 w-10 opacity-90 transition-transform duration-300 group-hover:scale-110" />
                          <span className="font-mono text-xs font-medium tracking-wide opacity-85">
                            {project.tech.slice(0, 3).join(' · ')}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6">
                      <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/80 dark:text-slate-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 px-6 py-4 dark:border-slate-800/80">
                    <div className="flex items-center gap-4">
                      {hasLive ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-500 dark:text-indigo-400"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Live Demo
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
                          Local / In Deployment
                        </span>
                      )}

                      {hasRepo && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                        >
                          <SocialIcon name="github" className="h-4 w-4" />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
