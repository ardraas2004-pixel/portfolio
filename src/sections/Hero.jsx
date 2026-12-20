import { MotionConfig, motion } from 'motion/react'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import PortfolioCanvas from '../three/PortfolioCanvas'

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ardraas2004/',
    label: 'Visit Ardra A S on LinkedIn',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4.5 w-4.5"
        aria-hidden="true"
      >
        <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    ),
  },
  {
    name: 'GitHub',
    href: 'https://github.com/ardraas2004-pixel',
    label: 'Visit Ardra A S on GitHub',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4.5 w-4.5"
        aria-hidden="true"
      >
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
]

const EASE_COSMIC = [0.22, 1, 0.36, 1]

export default function Hero() {


  const handleExploreClick = (event) => {
    event.preventDefault()
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const projectsEl = document.getElementById('projects')

    if (projectsEl) {
      projectsEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }

    if (window.location.hash !== '#projects') {
      window.history.replaceState(null, '', '#projects')
    }
  }



  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        aria-label="Hero introduction"
        className="relative isolate flex min-h-screen w-full items-center overflow-hidden bg-[var(--cosmic-black)]"
      >
        {/* Full-bleed 3D Cosmic Orchid Universe Canvas (single primary instance) */}
        <div
          className="absolute inset-0 z-0"
          aria-hidden="true"
        >
          <PortfolioCanvas />
        </div>

        {/* Soft contrast scrims keep HTML typography effortlessly legible over the 3D scene */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(90deg, rgba(16, 13, 24, 0.86) 0%, rgba(16, 13, 24, 0.56) 38%, rgba(16, 13, 24, 0.12) 68%, rgba(16, 13, 24, 0.24) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 13, 24, 0.82) 0%, rgba(16, 13, 24, 0.56) 44%, rgba(16, 13, 24, 0.18) 76%, rgba(16, 13, 24, 0.72) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-28"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(16, 13, 24, 0.82) 100%)',
          }}
        />

        {/* Separate HTML Hero Content Layer */}
        <div className="pointer-events-none relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-start px-5 pb-20 pt-28 sm:px-8 sm:pt-32 lg:justify-center lg:px-6 lg:py-24">
          <div className="max-w-xl text-center lg:text-left">
            {/* Location badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_COSMIC }}
              className="pointer-events-auto mb-6 inline-flex items-center gap-2 rounded-full border border-[rgb(200_162_255/0.24)] bg-[rgb(21_16_32/0.62)] px-4 py-1.5 text-xs font-medium tracking-[0.04em] text-[var(--text-secondary)] shadow-[0_0_24px_-10px_rgb(155_93_229/0.5)] backdrop-blur-md sm:text-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--nebula-pink)] shadow-[0_0_10px_var(--nebula-pink)]" />
              <MapPin className="h-3.5 w-3.5 text-[var(--soft-lavender)]" aria-hidden="true" />
              <span>Trivandrum, Kerala, India</span>
            </motion.div>

            {/* Primary Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE_COSMIC }}
              className="font-heading text-5xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.03]"
            >
              <span className="block drop-shadow-[0_4px_24px_rgba(16,13,24,0.65)]">
                ARDRA{' '}
                <span className="cosmic-text-gradient">A S</span>
              </span>
            </motion.h1>

            {/* Role Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: EASE_COSMIC }}
              className="mt-4 font-heading text-xl font-medium tracking-[0.01em] text-[var(--soft-lavender)] sm:text-2xl"
            >
              Aspiring Full Stack Developer
              <span
                aria-hidden="true"
                className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-[var(--champagne-gold)] align-middle shadow-[0_0_10px_var(--champagne-gold)]"
              />
            </motion.p>

            {/* Supporting Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EASE_COSMIC }}
              className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.06rem] lg:mx-0"
            >
              Building meaningful digital experiences through modern web
              technologies, creative thinking and continuous learning.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: EASE_COSMIC }}
              className="pointer-events-auto mt-8 flex flex-col items-stretch justify-center gap-3.5 sm:flex-row sm:items-center lg:justify-start"
            >
              <a
                href="#projects"
                onClick={handleExploreClick}
                className="group relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3 font-heading text-sm font-semibold tracking-[0.02em] text-[var(--text-primary)] shadow-[0_0_32px_-8px_rgb(155_93_229/0.75),0_10px_28px_-10px_rgb(241_91_181/0.45)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_-6px_rgb(241_91_181/0.65),0_0_24px_-4px_rgb(155_93_229/0.8)] sm:text-[0.95rem]"
                style={{
                  background:
                    'linear-gradient(135deg, #9B5DE5 0%, #C8A2FF 48%, #F15BB5 100%)',
                }}
              >
                <span className="relative z-10 text-[#100D18]">
                  Explore My Work
                </span>
                <ArrowRight
                  className="relative z-10 h-4 w-4 text-[#100D18] transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="/Ardra_Resume.pdf"
                download="Ardra_Resume.pdf"
                className="cosmic-glass inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 font-heading text-sm font-medium tracking-[0.02em] text-[var(--text-primary)] sm:text-[0.95rem]"
              >
                <Download
                  className="h-4 w-4 text-[var(--champagne-gold)]"
                  aria-hidden="true"
                />
                <span>Download Resume</span>
              </a>
            </motion.div>




            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: EASE_COSMIC }}
              className="pointer-events-auto mt-8 flex items-center justify-center gap-3 lg:justify-start"
            >
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]/80">
                Connect
              </span>
              <span
                aria-hidden="true"
                className="h-px w-8 bg-gradient-to-r from-[rgb(200_162_255/0.5)] to-transparent"
              />
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="cosmic-glass inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] transition-all duration-250 hover:scale-105 hover:text-[var(--soft-lavender)] hover:shadow-[0_0_24px_-6px_rgb(155_93_229/0.7)]"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Subtle cosmic scroll cue at bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        >
          <span className="font-heading text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--text-secondary)]/70">
            Scroll
          </span>
          <span className="relative h-8 w-px overflow-hidden bg-[rgb(200_162_255/0.22)]">
            <motion.span
              animate={{ y: ['-100%', '180%'] }}
              transition={{
                repeat: Infinity,
                duration: 2.2,
                ease: 'easeInOut',
              }}
              className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-[var(--soft-lavender)] to-[var(--nebula-pink)]"
            />
          </span>
        </motion.div>
      </section>
    </MotionConfig>
  )
}
