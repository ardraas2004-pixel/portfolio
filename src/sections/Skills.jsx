import { useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import {
  Code2,
  Database,
  Palette,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react'
import {
  SKILL_CATEGORIES,
  SKILL_FILTERS,
  STATUS_META,
} from '../data/skills'
import SkillCard from '../components/skills/SkillCard'

const EASE_COSMIC = [0.22, 1, 0.36, 1]

const CATEGORY_ICONS = {
  code: Code2,
  server: Server,
  database: Database,
  palette: Palette,
  wrench: Wrench,
}

const ACCENT_STYLES = {
  lavender: {
    iconWrap: 'border-[rgb(200_162_255/0.32)] bg-[rgb(155_93_229/0.16)]',
    iconColor: 'text-[var(--soft-lavender)]',
    line: 'from-[var(--cosmic-orchid)] via-[var(--soft-lavender)] to-transparent',
    glow: 'radial-gradient(45% 65% at 15% 15%, rgb(155 93 229 / 0.14), transparent 72%)',
  },
  pink: {
    iconWrap: 'border-[rgb(241_91_181/0.3)] bg-[rgb(241_91_181/0.13)]',
    iconColor: 'text-[var(--nebula-pink)]',
    line: 'from-[var(--nebula-pink)] via-[var(--soft-lavender)] to-transparent',
    glow: 'radial-gradient(45% 65% at 85% 15%, rgb(241 91 181 / 0.12), transparent 72%)',
  },
  gold: {
    iconWrap: 'border-[rgb(255_214_165/0.28)] bg-[rgb(255_214_165/0.11)]',
    iconColor: 'text-[var(--champagne-gold)]',
    line: 'from-[var(--champagne-gold)] via-[var(--soft-lavender)] to-transparent',
    glow: 'radial-gradient(45% 65% at 50% 10%, rgb(255 214 165 / 0.09), transparent 72%)',
  },
}

const UNIVERSE_PARTICLES = [
  { className: 'left-[7%] top-[18%] h-1.5 w-1.5 bg-[var(--soft-lavender)]', delay: 0, duration: 6.2 },
  { className: 'right-[10%] top-[12%] h-2 w-2 bg-[var(--nebula-pink)]', delay: 0.7, duration: 5.8 },
  { className: 'left-[14%] bottom-[26%] h-1.5 w-1.5 bg-[var(--champagne-gold)]', delay: 1.3, duration: 6.6 },
  { className: 'right-[16%] bottom-[18%] h-1.5 w-1.5 bg-[var(--cosmic-orchid)]', delay: 0.4, duration: 5.5 },
  { className: 'left-[50%] top-[6%] h-1 w-1 bg-[var(--soft-lavender)]', delay: 1.1, duration: 5.2 },
  { className: 'right-[28%] top-[42%] h-1 w-1 bg-[var(--champagne-gold)]', delay: 1.7, duration: 6.0 },
]

function CategoryPanel({ category, gridClass, panelIndex = 0 }) {
  const Icon = CATEGORY_ICONS[category.iconKey] ?? Code2
  const style = ACCENT_STYLES[category.accent] ?? ACCENT_STYLES.lavender

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.62,
        delay: Math.min(panelIndex * 0.06, 0.2),
        ease: EASE_COSMIC,
      }}
      className="relative overflow-hidden rounded-[2rem] border border-[rgb(200_162_255/0.16)] bg-[rgb(21_16_32/0.46)] p-5 shadow-[0_20px_54px_rgb(10_6_18/0.48),inset_0_1px_0_rgb(248_244_252/0.06)] backdrop-blur-xl sm:p-6 lg:p-7"
    >
      {/* Subtle panel atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: style.glow }}
      />

      {/* Category header */}
      <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-3.5">
          <div
            className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border shadow-[0_0_24px_-10px_rgb(155_93_229/0.55)] ${style.iconWrap}`}
          >
            <Icon className={`h-5 w-5 ${style.iconColor}`} aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-heading text-sm font-bold tracking-[0.08em] text-[var(--text-primary)] sm:text-base">
              {category.title}
            </h3>
            <p className="mt-1 max-w-xl text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              {category.description}
            </p>
          </div>
        </div>

        <span className="self-start rounded-full border border-[rgb(200_162_255/0.16)] bg-[rgb(16_13_24/0.55)] px-3 py-1 font-heading text-[11px] font-medium tracking-[0.06em] text-[var(--text-secondary)]">
          {category.skills.length}{' '}
          {category.skills.length === 1 ? 'tech' : 'techs'}
        </span>
      </div>

      {/* Delicate accent rule */}
      <div
        aria-hidden="true"
        className={`relative z-10 mt-5 h-px w-24 rounded-full bg-gradient-to-r opacity-80 ${style.line}`}
      />

      {/* Technology cards grid */}
      <div className={`relative z-10 mt-5 grid gap-3 sm:gap-4 ${gridClass}`}>
        {category.skills.map((skill, idx) => (
          <SkillCard key={skill.id} skill={skill} index={idx} />
        ))}
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('all')
  const filterRefs = useRef([])

  const frontend = SKILL_CATEGORIES.find((c) => c.id === 'frontend')
  const backend = SKILL_CATEGORIES.find((c) => c.id === 'backend')
  const database = SKILL_CATEGORIES.find((c) => c.id === 'database')
  const styling = SKILL_CATEGORIES.find((c) => c.id === 'styling')
  const tools = SKILL_CATEGORIES.find((c) => c.id === 'tools')

  const selectedCategory = SKILL_CATEGORIES.find((c) => c.id === activeFilter)

  const handleFilterKeyDown = (event, index) => {
    const lastIndex = SKILL_FILTERS.length - 1
    let nextIndex = null

    if (event.key === 'ArrowRight') {
      nextIndex = index === lastIndex ? 0 : index + 1
    } else if (event.key === 'ArrowLeft') {
      nextIndex = index === 0 ? lastIndex : index - 1
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = lastIndex
    }

    if (nextIndex !== null) {
      event.preventDefault()
      const nextFilter = SKILL_FILTERS[nextIndex]
      setActiveFilter(nextFilter.id)
      filterRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="relative isolate scroll-mt-24 overflow-hidden bg-[var(--cosmic-black)] py-24 sm:py-28 lg:py-32"
      >
        {/* Subtle top cosmic divider */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgb(200 162 255 / 0.24), rgb(241 91 181 / 0.18), transparent)',
          }}
        />

        {/* Dreamy nebula background washes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(50% 44% at 50% 18%, rgb(155 93 229 / 0.18) 0%, transparent 72%), radial-gradient(42% 38% at 12% 72%, rgb(241 91 181 / 0.12) 0%, transparent 70%), radial-gradient(40% 36% at 88% 66%, rgb(43 23 72 / 0.62) 0%, transparent 72%)',
          }}
        />

        {/* Decorative concentric CSS orbital rings (zero heavy Canvas) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-28 -z-10 h-[560px] w-[560px] -translate-x-1/2 sm:h-[760px] sm:w-[760px]"
        >
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-[rgb(200_162_255/0.09)]"
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--soft-lavender)] opacity-70 shadow-[0_0_12px_var(--soft-lavender)]" />
          </motion.div>

          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: -360 }}
            transition={{ duration: 86, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-16 rounded-full border border-dashed border-[rgb(241_91_181/0.1)]"
          >
            <span className="absolute bottom-4 right-1/4 h-2 w-2 rounded-full bg-[var(--champagne-gold)] opacity-65 shadow-[0_0_12px_var(--champagne-gold)]" />
          </motion.div>
        </div>

        {/* Small floating cosmic particles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          {UNIVERSE_PARTICLES.map((particle, idx) => (
            <motion.span
              key={idx}
              animate={{
                y: [0, -14, 0],
                opacity: [0.3, 0.85, 0.3],
              }}
              transition={{
                duration: particle.duration,
                delay: particle.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute rounded-full shadow-[0_0_10px_currentColor] ${particle.className}`}
            />
          ))}
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-6">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_COSMIC }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[rgb(200_162_255/0.22)] bg-[rgb(21_16_32/0.66)] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--soft-lavender)] backdrop-blur-md">
              <Sparkles
                className="h-3.5 w-3.5 text-[var(--nebula-pink)]"
                aria-hidden="true"
              />
              <span>Technical Skills</span>
            </div>

            <h2
              id="skills-heading"
              className="font-heading text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]"
            >
              My Technical{' '}
              <span className="cosmic-text-gradient">Universe</span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[1.05rem]">
              Technologies and tools I use to build digital experiences.
            </p>
          </motion.div>

          {/* Interactive Category Filter Bar & Honest Status Legend */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.58, delay: 0.08, ease: EASE_COSMIC }}
            className="mt-10 flex flex-col items-center gap-4"
          >
            <div
              role="tablist"
              aria-label="Filter technical skills by category"
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-3xl border border-[rgb(200_162_255/0.18)] bg-[rgb(21_16_32/0.64)] p-1.5 shadow-[0_12px_34px_rgb(10_6_18/0.46),inset_0_1px_0_rgb(248_244_252/0.07)] backdrop-blur-xl sm:rounded-full"
            >
              {SKILL_FILTERS.map((filter, index) => {
                const isSelected = activeFilter === filter.id
                return (
                  <button
                    key={filter.id}
                    ref={(el) => {
                      filterRefs.current[index] = el
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(filter.id)}
                    onKeyDown={(event) => handleFilterKeyDown(event, index)}
                    className={`relative rounded-full px-3.5 py-2 font-heading text-xs font-medium tracking-[0.02em] transition-colors duration-250 sm:px-4 sm:text-sm ${isSelected
                      ? 'text-[var(--soft-lavender)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="skills-filter-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                          mass: 0.7,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-[rgb(200_162_255/0.36)] bg-[rgb(155_93_229/0.2)] shadow-[0_0_20px_-6px_rgb(155_93_229/0.65)]"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Honest Learning Status Legend */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[var(--text-secondary)]">
              {Object.values(STATUS_META).map((meta) => (
                <span key={meta.label} className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${meta.dotClass}`}
                  />
                  <span>{meta.label}</span>
                </span>
              ))}
            </div>
          </motion.div>

          {/* Skill Categories Grid */}
          <div className="mt-12">
            <AnimatePresence mode="wait">
              {activeFilter === 'all' ? (
                <motion.div
                  key="all-categories"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: EASE_COSMIC }}
                  className="space-y-6"
                >
                  {/* Row 1: Frontend (4 cards) */}
                  <CategoryPanel
                    category={frontend}
                    gridClass="grid-cols-2 sm:grid-cols-4"
                    panelIndex={0}
                  />

                  {/* Row 2: Backend (2) + Database (2) paired harmoniously */}
                  <div className="grid gap-6 lg:grid-cols-2">
                    <CategoryPanel
                      category={backend}
                      gridClass="grid-cols-2"
                      panelIndex={1}
                    />


                    <CategoryPanel
                      category={database}
                      gridClass="grid-cols-2"
                      panelIndex={2}
                    />

                  </div>

                  {/* Row 3: UI and Styling (3 cards) */}
                  <CategoryPanel
                    category={styling}
                    gridClass="grid-cols-2 sm:grid-cols-3"
                    panelIndex={3}
                  />

                  {/* Row 4: Development Tools (4 cards) */}
                  <CategoryPanel
                    category={tools}
                    gridClass="grid-cols-2 sm:grid-cols-3"
                    panelIndex={4}
                  />
                </motion.div>
              ) : (
                selectedCategory && (
                  <motion.div
                    key={selectedCategory.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: EASE_COSMIC }}
                    className="mx-auto max-w-4xl"
                  >
                    <CategoryPanel
                      category={selectedCategory}
                      gridClass={
                        selectedCategory.skills.length === 2
                          ? 'grid-cols-2'
                          : selectedCategory.skills.length === 3
                            ? 'grid-cols-2 sm:grid-cols-3'
                            : 'grid-cols-2 sm:grid-cols-4'
                      }
                      panelIndex={0}
                    />
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </MotionConfig >
  )
}
