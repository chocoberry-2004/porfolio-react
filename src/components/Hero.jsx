import { useState } from 'react'
import { ArrowRight, Check, Copy, Download, MapPin, Sparkles } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import SocialIcon from './SocialIcon'

export default function Hero() {
  const { profile, socials, about } = portfolioData
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-28"
    >
      {/* Decorative dot grid & floating ambient orbs */}
      <div
        className="bg-dot-grid pointer-events-none absolute inset-0 text-slate-300/60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] dark:text-slate-800/70"
        aria-hidden="true"
      />
      <div
        className="animate-float-slow pointer-events-none absolute -top-28 left-1/3 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/12"
        aria-hidden="true"
      />
      <div
        className="animate-float-reverse pointer-events-none absolute -bottom-24 right-1/4 h-72 w-96 rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-500/10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 backdrop-blur-xs dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </div>

            <h1
              className="animate-fade-up text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white"
              style={{ animationDelay: '80ms' }}
            >
              Hi, I&apos;m {profile.name}.{' '}
              <span className="animate-gradient block bg-gradient-to-r from-indigo-600 via-cyan-500 to-violet-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-cyan-400 dark:to-violet-400">
                {profile.role}.
              </span>
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 sm:text-xl dark:text-slate-400"
              style={{ animationDelay: '160ms' }}
            >
              {profile.tagline}
            </p>

            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '240ms' }}
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-500 hover:shadow-md hover:shadow-indigo-600/30 active:translate-y-0"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Get in Touch
              </a>

              {profile.resumeUrl && profile.resumeUrl !== '#contact' && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
                >
                  <Download className="h-4 w-4" />
                  Resume
                </a>
              )}
            </div>

            <div
              className="animate-fade-up mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: '320ms' }}
            >
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={social.name}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-xs font-medium text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-400/50 dark:hover:text-indigo-400"
                >
                  <SocialIcon name={social.icon} className="h-4 w-4" />
                  <span>{social.name}</span>
                </a>
              ))}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-3 py-2 text-xs font-medium text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-300 dark:hover:border-indigo-400/50 dark:hover:text-indigo-400"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Email copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Recruiter Quick-Scan Snapshot Card with subtle decorative glow */}
          <div
            className="animate-fade-up lg:col-span-5"
            style={{ animationDelay: '220ms' }}
          >
            <div className="group relative rounded-2xl p-[1px] transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10">
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/30 via-cyan-500/20 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="glass-card relative rounded-2xl border p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Sparkles className="h-3.5 w-3.5 text-indigo-500 transition-transform duration-300 group-hover:rotate-12" />
                    <span>recruiter_snapshot.json</span>
                  </div>
                  <span className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                    Open to Work
                  </span>
                </div>

                {profile.avatar && (
                  <div className="mt-5 flex items-center gap-5">
                    <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 p-[3px] shadow-md shadow-indigo-500/20 sm:h-32 sm:w-32">
                      <img
                        src={profile.avatar}
                        alt={profile.name}
                        className="h-full w-full rounded-full object-cover object-top"
                      />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">
                        {profile.name}
                      </p>
                      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                        {profile.role}
                      </p>
                    </div>
                  </div>
                )}

                <dl className="mt-5 grid grid-cols-2 gap-4">
                  {about.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-100 bg-slate-50/80 p-3.5 transition-colors duration-200 hover:border-indigo-500/30 dark:border-slate-800/80 dark:bg-slate-950/60"
                    >
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3 text-xs text-slate-600 dark:border-slate-800/80 dark:bg-slate-950/60 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                    {profile.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
