import { CheckCircle2, MapPin } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import Reveal from './Reveal'

const principles = [
  {
    title: 'Full-Stack Ownership',
    detail: 'From MySQL database schema design (ERD) to Laravel APIs and responsive React UIs.',
  },
  {
    title: 'Clear Communication',
    detail: 'Honed through teaching and healthcare support — calm under pressure and team-first.',
  },
  {
    title: 'Quality & Security Minded',
    detail: 'Experience with PestPHP testing, authentication middleware, and network security.',
  },
]

export default function About() {
  const { about, profile } = portfolioData

  return (
    <section
      id="about"
      className="border-t border-slate-200/80 py-20 dark:border-slate-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              01 / About Me
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              {about.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="glass-card mt-6 inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm text-slate-600 dark:text-slate-400">
              <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
              <span>{profile.location}</span>
            </div>
          </Reveal>

          <div className="space-y-4 lg:col-span-5">
            {principles.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 100}>
                <div className="glass-card group rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/40">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600 transition-transform duration-300 group-hover:scale-110 dark:text-indigo-400" />
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
