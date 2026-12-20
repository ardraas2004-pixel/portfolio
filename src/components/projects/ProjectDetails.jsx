import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CheckCircle2, ExternalLink, Info, X } from 'lucide-react'
import { GitHubIcon, ProjectVisual } from './ProjectCard'

export default function ProjectDetails({ project, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!project) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = requestAnimationFrame(() => {
      closeButtonRef.current?.focus()
    })

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      cancelAnimationFrame(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="presentation"
        >
          {/* Backdrop scrim */}
          <motion.div
            key="details-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-[rgb(10_6_18/0.78)] backdrop-blur-md"
          />

          {/* Modal panel */}
          <motion.div
            key="details-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-details-title"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[2rem] border border-[rgb(200_162_255/0.28)] bg-[#20162E] shadow-[0_32px_90px_rgb(6_3_12/0.86),0_0_52px_-12px_rgb(155_93_229/0.55)] sm:rounded-[2rem]"
          >
            {/* Top cosmic accent shimmer */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px"
              style={{
                background:
                  'linear-gradient(90deg, transparent, var(--soft-lavender), var(--nebula-pink), transparent)',
              }}
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[rgb(200_162_255/0.14)] bg-[rgb(21_16_32/0.8)] px-5 py-4 sm:px-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-heading text-xs font-semibold tracking-[0.12em] text-[var(--champagne-gold)]">
                    PROJECT {project.number}
                  </span>
                  <span className="text-[var(--text-secondary)]/40">•</span>
                  <span className="text-xs font-medium text-[var(--soft-lavender)]">
                    {project.categoryLabel}
                  </span>
                </div>
                <h3
                  id="project-details-title"
                  className="mt-1 font-heading text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[rgb(200_162_255/0.24)] bg-[rgb(43_23_72/0.5)] text-[var(--text-primary)] transition-all duration-200 hover:border-[rgb(200_162_255/0.5)] hover:bg-[rgb(155_93_229/0.26)] hover:text-[var(--soft-lavender)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
              <ProjectVisual project={project} className="aspect-[16/9]" />

              {/* Full description */}
              <div className="mt-6">
                <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[var(--soft-lavender)]">
                  Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[0.96rem]">
                  {project.description}
                </p>
              </div>

              {/* Technologies */}
              <div className="mt-6">
                <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[var(--soft-lavender)]">
                  Technologies Used
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-[rgb(200_162_255/0.24)] bg-[rgb(16_13_24/0.66)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Features */}
              <div className="mt-6">
                <h4 className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[var(--soft-lavender)]">
                  Key Features
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 rounded-xl border border-[rgb(200_162_255/0.12)] bg-[rgb(16_13_24/0.46)] px-3 py-2 text-xs text-[var(--text-secondary)] sm:text-sm"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--soft-lavender)]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Available links or honest placeholder note */}
              <div className="mt-6 border-t border-[rgb(200_162_255/0.14)] pt-5">
                {project.githubUrl || project.liveUrl ? (
                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 font-heading text-sm font-semibold text-[#100D18] transition-all duration-250 hover:scale-[1.02]"
                        style={{
                          background:
                            'linear-gradient(135deg, #9B5DE5 0%, #C8A2FF 48%, #F15BB5 100%)',
                        }}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cosmic-glass inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-2.5 font-heading text-sm font-medium text-[var(--text-primary)]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>GitHub Repository</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="flex items-start gap-2.5 rounded-2xl border border-[rgb(255_214_165/0.22)] bg-[rgb(16_13_24/0.55)] px-4 py-3 text-xs text-[var(--text-secondary)]">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--champagne-gold)]"
                      aria-hidden="true"
                    />
                    <span>
                      GitHub repository and live frontend demo links are not
                      added yet. Add verified URLs in{' '}
                      <code className="rounded bg-[rgb(43_23_72/0.75)] px-1.5 py-0.5 text-[var(--champagne-gold)]">
                        src/data/projects.js
                      </code>{' '}
                      to enable them.
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
