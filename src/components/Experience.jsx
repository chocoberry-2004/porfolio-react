import { Briefcase } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import Reveal from './Reveal'

export default function Experience() {
  const { experience } = portfolioData

  return (
    <section
      id="experience"
      className="border-t border-slate-200/80 py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            04 / Career
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Work Experience
          </h2>
        </Reveal>

        <div className="mt-10 space-y-6 border-l border-slate-200 pl-6 dark:border-slate-800 sm:pl-8">
          {experience.map((item, idx) => (
            <Reveal
              key={`${item.company}-${item.period}`}
              delay={idx * 100}
              className="relative"
            >
              <span className="absolute -left-[33px] top-6 flex h-5 w-5 items-center justify-center rounded-full border border-indigo-500 bg-slate-50 text-indigo-600 shadow-xs dark:bg-slate-950 dark:text-indigo-400 sm:-left-[41px]">
                <Briefcase className="h-3 w-3" />
              </span>

              <div className="glass-card rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/40">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {item.role}
                    </h3>
                    <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                      {item.company}
                    </p>
                  </div>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {item.period}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>

                <ul className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-400">
                  {item.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
