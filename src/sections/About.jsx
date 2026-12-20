import { MotionConfig, motion } from 'motion/react'
import {
  ArrowRight,
  Code2,
  GraduationCap,
  ImagePlus,
  Layers,
  MapPin,
  Monitor,
  Sparkles,
} from 'lucide-react'

const EASE_COSMIC = [0.22, 1, 0.36, 1]

const PROFILE_HIGHLIGHTS = [
  {
    id: 'education',
    label: 'Education',
    title: 'BTech Studies',
    detail: 'Sree Chitra Thirunal College of Engineering',
    icon: GraduationCap,
    accent: 'text-[var(--soft-lavender)]',
    ring: 'bg-[rgb(155_93_229/0.16)] border-[rgb(200_162_255/0.28)]',
  },
  {
    id: 'training',
    label: 'Current Training',
    title: 'MEARN Full Stack Development',
    detail: 'Luminar Technolab, Trivandrum',
    icon: Code2,
    accent: 'text-[var(--nebula-pink)]',
    ring: 'bg-[rgb(241_91_181/0.14)] border-[rgb(241_91_181/0.28)]',
  },
  {
    id: 'location',
    label: 'Location',
    title: 'Trivandrum, Kerala',
    detail: 'India',
    icon: MapPin,
    accent: 'text-[var(--champagne-gold)]',
    ring: 'bg-[rgb(255_214_165/0.12)] border-[rgb(255_214_165/0.26)]',
  },
]

const WHAT_I_DO = [
  {
    id: 'frontend',
    title: 'FRONTEND DEVELOPMENT',
    description:
      'Building responsive and interactive interfaces using modern frontend technologies.',
    icon: Monitor,
    glow: 'from-[rgb(155_93_229/0.26)] via-[rgb(200_162_255/0.08)] to-transparent',
    iconBg: 'bg-[rgb(155_93_229/0.18)] border-[rgb(200_162_255/0.32)]',
    iconColor: 'text-[var(--soft-lavender)]',
  },
  {
    id: 'fullstack',
    title: 'FULL STACK DEVELOPMENT',
    description:
      'Learning frontend, backend and database technologies through practical projects.',
    icon: Layers,
    glow: 'from-[rgb(241_91_181/0.22)] via-[rgb(155_93_229/0.08)] to-transparent',
    iconBg: 'bg-[rgb(241_91_181/0.15)] border-[rgb(241_91_181/0.3)]',
    iconColor: 'text-[var(--nebula-pink)]',
  },
  {
    id: 'creative',
    title: 'CREATIVE WEB EXPERIENCES',
    description:
      'Exploring modern UI design, animations and interactive website experiences.',
    icon: Sparkles,
    glow: 'from-[rgb(255_214_165/0.2)] via-[rgb(200_162_255/0.06)] to-transparent',
    iconBg: 'bg-[rgb(255_214_165/0.13)] border-[rgb(255_214_165/0.28)]',
    iconColor: 'text-[var(--champagne-gold)]',
  },
]

const FLOATING_PARTICLES = [
  { className: 'left-[8%] top-[14%] h-1.5 w-1.5 bg-[var(--soft-lavender)]', delay: 0, duration: 5.5 },
  { className: 'right-[12%] top-[22%] h-2 w-2 bg-[var(--nebula-pink)]', delay: 0.8, duration: 6.2 },
  { className: 'left-[18%] bottom-[20%] h-1.5 w-1.5 bg-[var(--champagne-gold)]', delay: 1.4, duration: 5.8 },
  { className: 'right-[9%] bottom-[16%] h-1.5 w-1.5 bg-[var(--cosmic-orchid)]', delay: 0.4, duration: 6.6 },
  { className: 'left-[48%] top-[8%] h-1 w-1 bg-[var(--soft-lavender)]', delay: 1.1, duration: 5.1 },
]

export default function About() {
  const handleScrollToSection = (event, targetId) => {
    event.preventDefault()
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const target = document.getElementById(targetId)

    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }

    if (window.location.hash !== `#${targetId}`) {
      window.history.replaceState(null, '', `#${targetId}`)
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative isolate scroll-mt-24 overflow-hidden bg-[var(--cosmic-black)] py-24 sm:py-28 lg:py-32"
      >
        {/* Subtle CSS Nebula Background Layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(48% 42% at 14% 28%, rgb(155 93 229 / 0.16) 0%, transparent 72%), radial-gradient(42% 38% at 88% 24%, rgb(241 91 181 / 0.11) 0%, transparent 70%), radial-gradient(50% 42% at 50% 90%, rgb(43 23 72 / 0.58) 0%, transparent 74%)',
          }}
        />

        {/* Delicate top section divider blending from Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgb(200 162 255 / 0.24), rgb(241 91 181 / 0.18), transparent)',
          }}
        />

        {/* Ambient floating particles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {FLOATING_PARTICLES.map((particle, index) => (
            <motion.span
              key={index}
              animate={{
                y: [0, -14, 0],
                opacity: [0.35, 0.85, 0.35],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute rounded-full shadow-[0_0_12px_currentColor] ${particle.className}`}
            />
          ))}
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-6">
          {/* Two-Column About Layout */}
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            {/* LEFT SIDE — Profile Frame & Cosmic Accents */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.72, ease: EASE_COSMIC }}
              className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
            >
              <div className="relative mx-auto flex aspect-[4/5] w-full max-w-[360px] items-center justify-center">
                {/* Soft outer purple & pink halo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-6 rounded-[2.75rem] opacity-70 blur-3xl"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 30%, rgb(155 93 229 / 0.38), rgb(241 91 181 / 0.16) 52%, transparent 76%)',
                  }}
                />

                {/* Soft tilted orbital ring 1 */}
                <motion.div
                  aria-hidden="true"
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute -inset-5 rounded-full border border-[rgb(200_162_255/0.2)]"
                >
                  <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--soft-lavender)] shadow-[0_0_14px_var(--soft-lavender)]" />
                </motion.div>

                {/* Soft tilted orbital ring 2 */}
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute -inset-9 hidden rounded-full border border-dashed border-[rgb(241_91_181/0.16)] sm:block"
                >
                  <span className="absolute bottom-2 right-12 h-2 w-2 rounded-full bg-[var(--champagne-gold)] shadow-[0_0_12px_var(--champagne-gold)]" />
                </motion.div>

                {/* Floating decorative geometric diamond (top-left) */}
                <motion.div
                  aria-hidden="true"
                  animate={{ y: [0, -10, 0], rotate: [45, 58, 45] }}
                  transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -left-3 top-10 z-20 h-6 w-6 rounded-md border border-[rgb(200_162_255/0.45)] bg-[rgb(155_93_229/0.18)] shadow-[0_0_20px_-4px_rgb(155_93_229/0.75)] backdrop-blur-sm"
                />

                {/* Floating decorative glowing ring accent (bottom-right) */}
                <motion.div
                  aria-hidden="true"
                  animate={{ y: [0, 9, 0], scale: [1, 1.06, 1] }}
                  transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute -right-3 bottom-12 z-20 h-8 w-8 rounded-full border-2 border-[rgb(241_91_181/0.45)] bg-[rgb(241_91_181/0.1)] shadow-[0_0_22px_-4px_rgb(241_91_181/0.7)] backdrop-blur-sm"
                />

                {/* Rounded Glassmorphic Profile Frame */}
                <div className="group relative z-10 h-full w-full overflow-hidden rounded-[2rem] border border-[rgb(200_162_255/0.28)] bg-[rgb(21_16_32/0.76)] p-2.5 shadow-[0_24px_64px_rgb(10_6_18/0.72),0_0_42px_-14px_rgb(155_93_229/0.5),inset_0_1px_0_rgb(248_244_252/0.12)] backdrop-blur-xl transition-all duration-500 hover:border-[rgb(200_162_255/0.48)] hover:shadow-[0_28px_72px_rgb(10_6_18/0.8),0_0_52px_-10px_rgb(155_93_229/0.62)]">
                  {/* Subtle gradient shimmer border top */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-px"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, var(--soft-lavender), var(--nebula-pink), transparent)',
                    }}
                  />

                  {/*
                    Profile Photograph Area (Placeholder)
                    To use your actual photograph, place it at public/profile.jpg and replace
                    the placeholder content below with:
                    <img
                      src="/profile.jpg"
                      alt="Portrait of Ardra A S, Aspiring Full Stack Developer"
                      className="h-full w-full object-cover object-top"
                    />
                  */}
                  <div
                    role="img"
                    aria-label="Profile photograph placeholder for Ardra A S, Aspiring Full Stack Developer"
                    className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.45rem] border border-[rgb(200_162_255/0.14)]"
                    style={{
                      background:
                        'linear-gradient(155deg, #1B1230 0%, #151020 48%, #2B1748 100%)',
                    }}
                  >
                    {/* Inner nebula ambient wash */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'radial-gradient(circle at 30% 24%, rgb(155 93 229 / 0.28), transparent 55%), radial-gradient(circle at 75% 78%, rgb(241 91 181 / 0.2), transparent 58%)',
                      }}
                    />

                    {/* Subtle concentric emblem rings */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute h-52 w-52 rounded-full border border-[rgb(200_162_255/0.12)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute h-36 w-36 rounded-full border border-[rgb(241_91_181/0.16)]"
                    />

                    {/* Clean monogram portrait placeholder */}
                    <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-[rgb(200_162_255/0.35)] bg-[rgb(21_16_32/0.7)] shadow-[0_0_32px_-8px_rgb(155_93_229/0.75),inset_0_1px_0_rgb(248_244_252/0.12)] backdrop-blur-md transition-transform duration-500 group-hover:scale-105">
                      <span className="cosmic-text-gradient font-heading text-3xl font-bold tracking-[0.06em]">
                        AS
                      </span>
                    </div>

                    <div className="relative z-10 mt-6 flex flex-col items-center gap-2 px-6 text-center">
                      <p className="font-heading text-base font-semibold tracking-[0.04em] text-[var(--text-primary)]">
                        Ardra A S
                      </p>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgb(200_162_255/0.22)] bg-[rgb(16_13_24/0.62)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)] backdrop-blur-sm">
                        <ImagePlus
                          className="h-3.5 w-3.5 text-[var(--soft-lavender)]"
                          aria-hidden="true"
                        />
                        <span>Profile photo coming soon</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT SIDE — Story, Education, Training, Location & CTA */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.72, delay: 0.08, ease: EASE_COSMIC }}
              className="lg:col-span-7"
            >
              {/* Supporting Heading / Eyebrow */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[rgb(200_162_255/0.22)] bg-[rgb(21_16_32/0.66)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--soft-lavender)] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--nebula-pink)] shadow-[0_0_8px_var(--nebula-pink)]" />
                <span>A Little About Me</span>
              </div>

              {/* Primary Section Heading */}
              <h2
                id="about-heading"
                className="font-heading text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
              >
                Turning Ideas Into{' '}
                <span className="cosmic-text-gradient">
                  Interactive Digital Experiences.
                </span>
              </h2>

              {/* Natural, authentic introduction */}
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.02rem]">
                <p>
                  Hello, I&apos;m{' '}
                  <span className="font-medium text-[var(--text-primary)]">
                    Ardra A S
                  </span>
                  , an aspiring Full Stack Developer based in Trivandrum,
                  Kerala, India. What started as curiosity about how modern
                  websites feel so smooth and responsive has grown into a
                  genuine passion for building interactive web applications that
                  turn ideas into something people enjoy using.
                </p>
                <p>
                  Through my{' '}
                  <span className="text-[var(--soft-lavender)]">
                    BTech studies
                  </span>{' '}
                  and my current{' '}
                  <span className="text-[var(--soft-lavender)]">
                    MEARN Full Stack Development
                  </span>{' '}
                  training at Luminar Technolab, Trivandrum, I&apos;ve been
                  strengthening my foundation in{' '}
                  <span className="text-[var(--text-primary)]">
                    JavaScript
                  </span>{' '}
                  and{' '}
                  <span className="text-[var(--text-primary)]">React.js</span>{' '}
                  while exploring backend APIs and databases through hands-on
                  practical projects. I enjoy learning modern tools step by step
                  and shaping clean, thoughtful interfaces along the way.
                </p>
              </div>

              {/* Education, Current Training & Location Info Cards */}
              <div className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {PROFILE_HIGHLIGHTS.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.12 + index * 0.06,
                        ease: EASE_COSMIC,
                      }}
                      className="cosmic-glass rounded-2xl p-4"
                    >
                      <div
                        className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border ${item.ring}`}
                      >
                        <Icon
                          className={`h-4.5 w-4.5 ${item.accent}`}
                          aria-hidden="true"
                        />
                      </div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--text-secondary)]/80">
                        {item.label}
                      </p>
                      <p className="mt-1 font-heading text-sm font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-snug text-[var(--text-secondary)]">
                        {item.detail}
                      </p>
                    </motion.div>
                  )
                })}
              </div>

              {/* Small CTA Button */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  onClick={(event) => handleScrollToSection(event, 'projects')}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-[rgb(200_162_255/0.35)] bg-[rgb(155_93_229/0.16)] px-6 py-2.5 font-heading text-sm font-semibold tracking-[0.02em] text-[var(--text-primary)] shadow-[0_0_24px_-10px_rgb(155_93_229/0.65)] backdrop-blur-md transition-all duration-300 hover:border-[rgb(200_162_255/0.55)] hover:bg-[rgb(155_93_229/0.26)] hover:shadow-[0_0_32px_-8px_rgb(241_91_181/0.5)]"
                >
                  <span>View My Projects</span>
                  <ArrowRight
                    className="h-4 w-4 text-[var(--soft-lavender)] transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#contact"
                  onClick={(event) => handleScrollToSection(event, 'contact')}
                  className="inline-flex min-h-11 items-center rounded-full px-3 py-2 font-heading text-sm font-medium text-[var(--text-secondary)] transition-colors duration-250 hover:text-[var(--soft-lavender)]"
                >
                  Let&apos;s Connect
                </a>
              </div>
            </motion.div>
          </div>

          {/* SUBSECTION — What I Do */}
          <div className="mt-24 sm:mt-28">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.62, ease: EASE_COSMIC }}
              className="mx-auto max-w-2xl text-center"
            >
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--soft-lavender)]">
                Focus Areas
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold tracking-[-0.02em] text-[var(--text-primary)] sm:text-3xl">
                What I <span className="cosmic-text-gradient">Do</span>
              </h3>
            </motion.div>

            <div className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
              {WHAT_I_DO.map((card, index) => {
                const Icon = card.icon
                return (
                  <motion.article
                    key={card.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: index * 0.08,
                      ease: EASE_COSMIC,
                    }}
                    whileHover={{ y: -6 }}
                    className="cosmic-glass group relative overflow-hidden rounded-3xl p-6 sm:p-7"
                  >
                    {/* Subtle corner cosmic glow */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br ${card.glow} opacity-65 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                    />

                    <div className="relative z-10">
                      <div
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border shadow-[0_0_24px_-10px_rgb(155_93_229/0.55)] transition-transform duration-300 group-hover:scale-105 ${card.iconBg}`}
                      >
                        <Icon
                          className={`h-5 w-5 ${card.iconColor}`}
                          aria-hidden="true"
                        />
                      </div>

                      <h4 className="mt-5 font-heading text-base font-semibold tracking-[0.04em] text-[var(--text-primary)]">
                        {card.title}
                      </h4>

                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {card.description}
                      </p>

                      {/* Delicate bottom accent line */}
                      <span
                        aria-hidden="true"
                        className="mt-6 block h-px w-12 rounded-full bg-gradient-to-r from-[var(--cosmic-orchid)] via-[var(--soft-lavender)] to-transparent opacity-70 transition-all duration-300 group-hover:w-20 group-hover:opacity-100"
                      />
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}
