import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { FolderGit2 } from 'lucide-react'
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects'
import ProjectCard from '../components/projects/ProjectCard'
import ProjectDetails from '../components/projects/ProjectDetails'

const EASE_COSMIC = [0.22, 1, 0.36, 1]

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filterRefs = useRef([])
  const triggerRef = useRef(null)

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  const handleViewDetails = useCallback((project, triggerEl) => {
    triggerRef.current = triggerEl
    setSelectedProject(project)
  }, [])

  const handleCloseDetails = useCallback(() => {
    setSelectedProject(null)
    requestAnimationFrame(() => {
      triggerRef.current?.focus()
    })
  }, [])

  const handleFilterKeyDown = (event, index) => {
    const lastIndex = PROJECT_CATEGORIES.length - 1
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
      setActiveCategory(PROJECT_CATEGORIES[nextIndex].id)
      filterRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        aria-labelledby="projects-heading"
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

        {/* Soft nebula atmospheric background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(52% 44% at 18% 20%, rgb(155 93 229 / 0.16) 0%, transparent 72%), radial-gradient(46% 42% at 86% 62%, rgb(241 91 181 / 0.12) 0%, transparent 72%), radial-gradient(54% 40% at 50% 94%, rgb(43 23 72 / 0.62) 0%, transparent 74%)',
          }}
        />

        {/* Minimal decorative orbital ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-24 -z-10 hidden h-[460px] w-[460px] rounded-full border border-[rgb(200_162_255/0.09)] lg:block"
        />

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
              <FolderGit2
                className="h-3.5 w-3.5 text-[var(--nebula-pink)]"
                aria-hidden="true"
              />
              <span>Projects</span>
            </div>

            <h2
              id="projects-heading"
              className="font-heading text-3xl font-bold tracking-[-0.025em] text-[var(--text-primary)] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]"
            >
              My Featured{' '}
              <span className="cosmic-text-gradient">Projects</span>
            </h2>

            <p className="mt-3 font-heading text-lg font-medium text-[var(--soft-lavender)] sm:text-xl">
              Turning Ideas Into Real Digital Experiences.
            </p>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              A collection of web applications and interfaces I developed
              through learning, practice and experimentation while growing my
              skills in frontend and full stack development.
            </p>
          </motion.div>

          {/* Category Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.56, delay: 0.08, ease: EASE_COSMIC }}
            className="mt-10 flex justify-center"
          >
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-3xl border border-[rgb(200_162_255/0.18)] bg-[rgb(21_16_32/0.64)] p-1.5 shadow-[0_12px_34px_rgb(10_6_18/0.46),inset_0_1px_0_rgb(248_244_252/0.07)] backdrop-blur-xl sm:rounded-full"
            >
              {PROJECT_CATEGORIES.map((category, index) => {
                const isSelected = activeCategory === category.id
                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      filterRefs.current[index] = el
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category.id)}
                    onKeyDown={(event) => handleFilterKeyDown(event, index)}
                    className={`relative rounded-full px-3.5 py-2 font-heading text-xs font-medium tracking-[0.02em] transition-colors duration-250 sm:px-4 sm:text-sm ${
                      isSelected
                        ? 'text-[var(--soft-lavender)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 34,
                          mass: 0.7,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-[rgb(200_162_255/0.36)] bg-[rgb(155_93_229/0.2)] shadow-[0_0_20px_-6px_rgb(155_93_229/0.65)]"
                      />
                    )}
                    <span className="relative z-10">{category.label}</span>
                  </button>
                )
              })}
            </div>
          </motion.div>

          {/* Projects Grid */}
          <div className="mt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EASE_COSMIC }}
                className={
                  filteredProjects.length === 1
                    ? 'mx-auto max-w-lg'
                    : 'grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'
                }
              >
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Accessible Project Details Modal */}
        <ProjectDetails
          project={selectedProject}
          onClose={handleCloseDetails}
        />
      </section>
    </MotionConfig>
  )
}
