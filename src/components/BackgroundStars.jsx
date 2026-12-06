const stars = [
  { top: '8%', left: '10%', size: 'h-1 w-1', duration: '3.6s', delay: '-0.4s', sparkle: false },
  { top: '14%', left: '24%', size: 'h-3 w-3', duration: '4.8s', delay: '-1.8s', sparkle: true },
  { top: '10%', left: '44%', size: 'h-1.5 w-1.5', duration: '4.1s', delay: '-2.2s', sparkle: false },
  { top: '18%', left: '62%', size: 'h-1 w-1', duration: '3.2s', delay: '-0.9s', sparkle: false },
  { top: '9%', left: '78%', size: 'h-3.5 w-3.5', duration: '5.2s', delay: '-3.1s', sparkle: true },
  { top: '22%', left: '90%', size: 'h-1.5 w-1.5', duration: '4.4s', delay: '-1.2s', sparkle: false },
  { top: '30%', left: '8%', size: 'h-1.5 w-1.5', duration: '4.6s', delay: '-2.7s', sparkle: false },
  { top: '36%', left: '34%', size: 'h-1 w-1', duration: '3.4s', delay: '-0.5s', sparkle: false },
  { top: '28%', left: '53%', size: 'h-3 w-3', duration: '5.5s', delay: '-2.4s', sparkle: true },
  { top: '39%', left: '72%', size: 'h-1.5 w-1.5', duration: '3.9s', delay: '-1.6s', sparkle: false },
  { top: '46%', left: '86%', size: 'h-3 w-3', duration: '4.9s', delay: '-3.5s', sparkle: true },
  { top: '52%', left: '16%', size: 'h-3 w-3', duration: '5.1s', delay: '-1.1s', sparkle: true },
  { top: '58%', left: '41%', size: 'h-1.5 w-1.5', duration: '4.2s', delay: '-2.9s', sparkle: false },
  { top: '54%', left: '64%', size: 'h-1 w-1', duration: '3.5s', delay: '-0.7s', sparkle: false },
  { top: '65%', left: '92%', size: 'h-1.5 w-1.5', duration: '4.7s', delay: '-2.1s', sparkle: false },
  { top: '71%', left: '6%', size: 'h-1 w-1', duration: '3.8s', delay: '-1.4s', sparkle: false },
  { top: '76%', left: '28%', size: 'h-1.5 w-1.5', duration: '4.3s', delay: '-3.3s', sparkle: false },
  { top: '73%', left: '51%', size: 'h-3.5 w-3.5', duration: '5.4s', delay: '-1.9s', sparkle: true },
  { top: '82%', left: '74%', size: 'h-1 w-1', duration: '3.7s', delay: '-0.8s', sparkle: false },
  { top: '88%', left: '18%', size: 'h-1.5 w-1.5', duration: '4.5s', delay: '-2.5s', sparkle: false },
  { top: '90%', left: '43%', size: 'h-1 w-1', duration: '3.3s', delay: '-1.5s', sparkle: false },
  { top: '86%', left: '88%', size: 'h-3 w-3', duration: '5.0s', delay: '-2.8s', sparkle: true },
]

const shootingStars = [
  { top: '-2%', left: '84%', angle: '-34deg', distance: '620px', width: 'w-44', duration: '9.5s', delay: '0.8s' },
  { top: '12%', left: '102%', angle: '-38deg', distance: '720px', width: 'w-52', duration: '13s', delay: '4.6s' },
  { top: '34%', left: '104%', angle: '-30deg', distance: '600px', width: 'w-36', duration: '11.5s', delay: '8.2s' },
  { top: '-4%', left: '60%', angle: '-40deg', distance: '520px', width: 'w-32', duration: '15s', delay: '11.5s' },
]

export default function BackgroundStars() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/70 to-sky-50 dark:from-[#02030a] dark:via-[#06091e] dark:to-[#09061a]"
      aria-hidden="true"
    >
      {/* Distant micro-starfield */}
      <div className="bg-starfield-far absolute inset-0 text-indigo-400/25 dark:text-slate-200/35" />

      {/* Diagonal Milky Way / Galactic dust band */}
      <div className="absolute -left-1/4 top-1/4 h-72 w-[150%] -rotate-[22deg] bg-gradient-to-r from-transparent via-indigo-400/15 to-transparent blur-3xl dark:via-indigo-500/20" />
      <div className="absolute -left-1/4 top-[28%] h-44 w-[150%] -rotate-[22deg] bg-gradient-to-r from-transparent via-fuchsia-400/10 via-50% to-cyan-400/15 blur-3xl dark:via-purple-500/18 dark:to-cyan-500/12" />

      {/* Deep space nebula clouds */}
      <div className="animate-float-slow absolute -top-24 left-1/4 h-[28rem] w-[28rem] rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-600/20" />
      <div className="animate-float-reverse absolute top-1/3 -right-24 h-[30rem] w-[30rem] rounded-full bg-cyan-400/15 blur-3xl dark:bg-cyan-500/15" />
      <div className="animate-float-slow absolute -bottom-28 left-1/3 h-[28rem] w-[28rem] rounded-full bg-violet-500/15 blur-3xl dark:bg-fuchsia-600/15" />
      <div className="animate-float-reverse absolute bottom-1/4 -left-24 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl dark:bg-blue-600/15" />

      {/* Luminous Crescent Moon */}
      <div className="animate-float-slow absolute right-[8%] top-20 sm:right-[10%] sm:top-24">
        <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
          <span className="absolute inset-0 scale-150 rounded-full bg-indigo-300/25 blur-2xl dark:bg-cyan-200/20" />
          <svg
            viewBox="0 0 120 120"
            className="relative h-full w-full opacity-45 drop-shadow-[0_0_24px_rgba(99,102,241,0.35)] dark:opacity-95 dark:drop-shadow-[0_0_30px_rgba(186,230,253,0.5)]"
          >
            <defs>
              <radialGradient id="moon-surface" cx="35%" cy="32%" r="70%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#e2e8f0" />
                <stop offset="100%" stopColor="#94a3b8" />
              </radialGradient>
              <mask id="moon-crescent">
                <rect width="120" height="120" fill="black" />
                <circle cx="60" cy="60" r="46" fill="white" />
                <circle cx="80" cy="46" r="38" fill="black" />
              </mask>
            </defs>
            <g mask="url(#moon-crescent)">
              <circle cx="60" cy="60" r="46" fill="url(#moon-surface)" />
              <circle cx="38" cy="52" r="7" fill="#94a3b8" opacity="0.28" />
              <circle cx="48" cy="78" r="5" fill="#94a3b8" opacity="0.24" />
              <circle cx="30" cy="70" r="3.5" fill="#94a3b8" opacity="0.22" />
              <circle cx="56" cy="36" r="4" fill="#94a3b8" opacity="0.2" />
            </g>
          </svg>
        </div>
      </div>

      {/* Twinkling foreground starfield */}
      {stars.map((star, idx) =>
        star.sparkle ? (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{
              top: star.top,
              left: star.left,
              '--star-duration': star.duration,
              '--star-delay': star.delay,
            }}
            className={`animate-twinkle absolute ${star.size} text-indigo-500/70 drop-shadow-[0_0_6px_rgba(99,102,241,0.55)] dark:text-cyan-200/90 dark:drop-shadow-[0_0_8px_rgba(165,243,252,0.75)]`}
          >
            <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4Z" />
          </svg>
        ) : (
          <span
            key={idx}
            style={{
              top: star.top,
              left: star.left,
              '--star-duration': star.duration,
              '--star-delay': star.delay,
            }}
            className={`animate-twinkle absolute rounded-full ${star.size} bg-indigo-500/60 shadow-[0_0_8px_rgba(99,102,241,0.5)] dark:bg-white/90 dark:shadow-[0_0_8px_rgba(255,255,255,0.8)]`}
          />
        ),
      )}

      {/* Realistic shooting stars with glowing head and tapered tail */}
      {shootingStars.map((streak, idx) => (
        <div
          key={idx}
          style={{
            top: streak.top,
            left: streak.left,
            '--shoot-angle': streak.angle,
            '--shoot-distance': streak.distance,
            '--shoot-duration': streak.duration,
            '--shoot-delay': streak.delay,
          }}
          className="animate-shooting-star absolute flex items-center"
        >
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500 shadow-[0_0_10px_2px_rgba(99,102,241,0.85)] dark:bg-white dark:shadow-[0_0_12px_3px_rgba(255,255,255,0.95),0_0_22px_6px_rgba(125,211,252,0.55)]" />
          <span
            className={`animate-meteor-tail -ml-0.5 h-[1.5px] ${streak.width} rounded-full bg-gradient-to-r from-indigo-500/90 via-cyan-400/50 to-transparent dark:from-white dark:via-cyan-200/70`}
          />
        </div>
      ))}
    </div>
  )
}
