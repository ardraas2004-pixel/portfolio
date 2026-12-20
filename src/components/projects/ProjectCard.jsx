import { motion } from 'motion/react'
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  GraduationCap,
  Image as ImageIcon,
  Plane,
  Snowflake,
  UtensilsCrossed,
  Wallet,
} from 'lucide-react'

const PREVIEW_ICONS = {
  plane: Plane,
  graduation: GraduationCap,
  wallet: Wallet,
  snowflake: Snowflake,
  utensils: UtensilsCrossed,
}

function GitHubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  )
}

export function ProjectVisual({ project, className = 'aspect-[16/10]' }) {
  const { previewTheme } = project
  const PreviewIcon = PREVIEW_ICONS[previewTheme.iconKey] ?? Plane

  if (project.image) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-2xl border border-[rgb(200_162_255/0.2)] bg-[#151020] ${className}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
    )
  }

  return (
    <div
      role="img"
      aria-label={`Screenshot placeholder for ${project.title}`}
      className={`relative flex w-full flex-col overflow-hidden rounded-2xl border border-[rgb(200_162_255/0.18)] ${className}`}
      style={{
        background:
          'linear-gradient(155deg, #161024 0%, #1C1330 52%, #2B1748 100%)',
      }}
    >
      {/* Ambient nebula glow inside floating window */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-110"
        style={{
          background: `radial-gradient(60% 58% at 74% 26%, ${previewTheme.glow}, transparent 72%), radial-gradient(50% 50% at 22% 84%, rgba(155, 93, 229, 0.18), transparent 72%)`,
        }}
      />

      {/* Minimal window chrome bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[rgb(200_162_255/0.12)] bg-[rgb(16_13_24/0.62)] px-3.5 py-2 backdrop-blur-sm">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[var(--nebula-pink)]/85" />
          <span className="h-2 w-2 rounded-full bg-[var(--champagne-gold)]/85" />
          <span className="h-2 w-2 rounded-full bg-[var(--soft-lavender)]/85" />
        </div>
        <span className="font-heading text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]/80">
          Project {project.number}
        </span>
      </div>

      {/* Centered floating digital window emblem */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-5 text-center">
        {/* Decorative orbit circle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-28 w-28 rounded-full border border-[rgb(200_162_255/0.14)] transition-transform duration-500 group-hover:scale-110"
        />

        <div
          className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[rgb(200_162_255/0.32)] bg-[rgb(16_13_24/0.68)] shadow-[0_0_28px_-8px_rgb(155_93_229/0.7)] transition-transform duration-300 group-hover:scale-110"
          style={{ color: previewTheme.accent }}
        >
          <PreviewIcon className="h-6 w-6" aria-hidden="true" />
        </div>

        <p className="mt-3 font-heading text-sm font-bold tracking-[0.1em] text-[var(--text-primary)] sm:text-base">
          {project.shortName}
        </p>
        <p className="mt-0.5 text-[11px] font-medium tracking-[0.04em] text-[var(--text-secondary)]/90">
          {previewTheme.tagText}
        </p>

        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[rgb(200_162_255/0.18)] bg-[rgb(16_13_24/0.58)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]/85">
          <ImageIcon className="h-3 w-3 text-[var(--soft-lavender)]" aria-hidden="true" />
          <span>Preview screenshot soon</span>
        </span>
      </div>
    </div>
  )
}

export { GitHubIcon }

export default function ProjectCard({ project, index = 0, onViewDetails }) {
  const visibleFeatures = project.features.slice(0, 3)
  const remainingFeaturesCount = Math.max(
    project.features.length - visibleFeatures.length,
    0,
  )

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.58,
        delay: Math.min(index * 0.06, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, rotateX: 1.5, rotateY: -1.5 }}
      style={{ transformPerspective: 1000 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[rgb(200_162_255/0.18)] bg-[rgb(32_22_46/0.74)] p-4 shadow-[0_18px_46px_rgb(10_6_18/0.58),inset_0_1px_0_rgb(248_244_252/0.08)] backdrop-blur-xl transition-[border-color,box-shadow,background-color] duration-300 hover:border-[rgb(200_162_255/0.44)] hover:bg-[rgb(32_22_46/0.9)] hover:shadow-[0_24px_56px_rgb(10_6_18/0.72),0_0_36px_-10px_rgb(155_93_229/0.55)] sm:p-5"
    >
      {/* Top shimmer line on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--soft-lavender), var(--nebula-pink), transparent)',
        }}
      />

      {/* Project Screenshot / Floating Window Preview */}
      <ProjectVisual project={project} />

      {/* Card Body */}
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-[rgb(200_162_255/0.24)] bg-[rgb(155_93_229/0.14)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--soft-lavender)]">
            {project.categoryLabel}
          </span>
          <span className="font-heading text-xs font-semibold tracking-[0.08em] text-[var(--champagne-gold)]/85">
            {project.number}
          </span>
        </div>

        <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-[var(--text-primary)] sm:text-xl">
          {project.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.shortDescription}
        </p>

        {/* Technology Tags */}
        <ul
          aria-label={`${project.title} technologies`}
          className="mt-4 flex flex-wrap gap-1.5"
        >
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-[rgb(200_162_255/0.16)] bg-[rgb(16_13_24/0.55)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)] transition-colors duration-200 group-hover:border-[rgb(200_162_255/0.28)] group-hover:text-[var(--text-primary)]"
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Main Features Preview */}
        <ul
          aria-label={`${project.title} key features`}
          className="mt-4 space-y-1.5 text-xs text-[var(--text-secondary)]"
        >
          {visibleFeatures.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--soft-lavender)]"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
          {remainingFeaturesCount > 0 && (
            <li className="pl-5 text-[11px] font-medium text-[var(--nebula-pink)]/90">
              +{remainingFeaturesCount} more features in details
            </li>
          )}
        </ul>

        {/* Action Buttons — only render GitHub / Live Demo when real URLs exist */}
        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
          <button
            type="button"
            onClick={(event) => onViewDetails(project, event.currentTarget)}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-full border border-[rgb(200_162_255/0.34)] bg-[rgb(155_93_229/0.18)] px-4 py-2 font-heading text-xs font-semibold tracking-[0.03em] text-[var(--text-primary)] transition-all duration-250 hover:border-[rgb(200_162_255/0.58)] hover:bg-[rgb(155_93_229/0.28)] hover:shadow-[0_0_24px_-8px_rgb(155_93_229/0.7)] sm:text-sm"
          >
            <Eye className="h-4 w-4 text-[var(--soft-lavender)]" aria-hidden="true" />
            <span>View Details</span>
          </button>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-[rgb(200_162_255/0.2)] bg-[rgb(16_13_24/0.62)] px-3.5 py-2 font-heading text-xs font-medium text-[var(--text-secondary)] transition-colors duration-250 hover:border-[rgb(200_162_255/0.4)] hover:text-[var(--text-primary)]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border border-[rgb(241_91_181/0.34)] bg-[rgb(241_91_181/0.14)] px-3.5 py-2 font-heading text-xs font-medium text-[var(--text-primary)] transition-colors duration-250 hover:border-[rgb(241_91_181/0.55)] hover:bg-[rgb(241_91_181/0.22)]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[var(--nebula-pink)]" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
