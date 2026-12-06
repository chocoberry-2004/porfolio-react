import { Code2, Database, Layers } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import Reveal from './Reveal'

const categoryIcons = [Code2, Layers, Database]

export default function Skills() {
  const { skills } = portfolioData

  return (
    <section
      id="skills"
      className="border-t border-slate-200/80 py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            02 / Skills &amp; Stack
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Technologies I work with
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            Core languages, frameworks, and engineering fundamentals I use to ship reliable web and mobile software.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {skills.map((group, idx) => {
            const Icon = categoryIcons[idx % categoryIcons.length]
            return (
              <Reveal key={group.category} delay={idx * 100}>
                <div className="glass-card group h-full rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/40">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 transition-transform duration-300 group-hover:scale-110 dark:text-indigo-400">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:text-indigo-600 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:text-indigo-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
