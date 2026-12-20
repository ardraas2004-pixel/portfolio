import { motion } from 'motion/react'
import { STATUS_META } from '../../data/skills'

function TechLogo({ id, color }) {
  const commonProps = {
    viewBox: '0 0 32 32',
    fill: 'none',
    className: 'h-7 w-7 transition-transform duration-300 group-hover:scale-110',
    'aria-hidden': 'true',
  }

  switch (id) {
    case 'html':
      return (
        <svg {...commonProps}>
          <path
            d="M5 4h22l-2 20-9 4-9-4L5 4Z"
            stroke={color}
            strokeWidth="1.9"
            strokeLinejoin="round"
            fill="rgb(155 93 229 / 0.14)"
          />
          <path
            d="M21 10H11l.6 6h8.8l-.6 6-3.8 1.5-3.8-1.5-.3-2.6"
            stroke="#F8F4FC"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'css':
      return (
        <svg {...commonProps}>
          <path
            d="M5 4h22l-2 20-9 4-9-4L5 4Z"
            stroke={color}
            strokeWidth="1.9"
            strokeLinejoin="round"
            fill="rgb(155 93 229 / 0.18)"
          />
          <path
            d="M10.5 10.5h11l-4.5 5h4.2l-.7 6.2-4.5 1.8-4.5-1.8-.3-2.4"
            stroke="#F8F4FC"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'javascript':
      return (
        <svg {...commonProps}>
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="6"
            stroke={color}
            strokeWidth="1.9"
            fill="rgb(255 214 165 / 0.1)"
          />
          <text
            x="16.5"
            y="21.5"
            textAnchor="middle"
            fill="#F8F4FC"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="12.5"
            fontWeight="700"
          >
            JS
          </text>
        </svg>
      )

    case 'react':
      return (
        <svg {...commonProps}>
          <circle cx="16" cy="16" r="2.6" fill={color} />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.8"
            stroke={color}
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.8"
            transform="rotate(60 16 16)"
            stroke="#F8F4FC"
            strokeOpacity="0.82"
            strokeWidth="1.5"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.8"
            transform="rotate(-60 16 16)"
            stroke="#F15BB5"
            strokeOpacity="0.8"
            strokeWidth="1.5"
          />
        </svg>
      )

    case 'nodejs':
      return (
        <svg {...commonProps}>
          <path
            d="M16 3.5 27 9.8v12.4L16 28.5 5 22.2V9.8L16 3.5Z"
            stroke={color}
            strokeWidth="1.9"
            strokeLinejoin="round"
            fill="rgb(155 93 229 / 0.14)"
          />
          <path
            d="M12.2 20.5v-9l7.6 9v-9"
            stroke="#F8F4FC"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    case 'express':
      return (
        <svg {...commonProps}>
          <rect
            x="3.5"
            y="6"
            width="25"
            height="20"
            rx="6"
            stroke={color}
            strokeWidth="1.8"
            fill="rgb(241 91 181 / 0.1)"
          />
          <text
            x="16"
            y="20.5"
            textAnchor="middle"
            fill="#F8F4FC"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="12"
            fontWeight="600"
            letterSpacing="-0.5"
          >
            ex
          </text>
        </svg>
      )

    case 'mongodb':
      return (
        <svg {...commonProps}>
          <path
            d="M16 4c4.8 4.4 7.5 8.8 7.5 13.1 0 4.5-3.2 7.9-7.5 9.6-4.3-1.7-7.5-5.1-7.5-9.6C8.5 12.8 11.2 8.4 16 4Z"
            stroke={color}
            strokeWidth="1.9"
            strokeLinejoin="round"
            fill="rgb(155 93 229 / 0.15)"
          />
          <path
            d="M16 11v17"
            stroke="#F8F4FC"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'mysql':
      return (
        <svg {...commonProps}>
          <ellipse
            cx="16"
            cy="8.5"
            rx="9.5"
            ry="3.6"
            stroke={color}
            strokeWidth="1.8"
            fill="rgb(255 214 165 / 0.1)"
          />
          <path
            d="M6.5 8.5v7c0 2 4.25 3.6 9.5 3.6s9.5-1.6 9.5-3.6v-7"
            stroke={color}
            strokeWidth="1.8"
          />
          <path
            d="M6.5 15.5v7c0 2 4.25 3.6 9.5 3.6s9.5-1.6 9.5-3.6v-7"
            stroke="#F8F4FC"
            strokeOpacity="0.82"
            strokeWidth="1.7"
          />
        </svg>
      )

    case 'bootstrap':
      return (
        <svg {...commonProps}>
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="6"
            stroke={color}
            strokeWidth="1.9"
            fill="rgb(155 93 229 / 0.16)"
          />
          <text
            x="16"
            y="21.5"
            textAnchor="middle"
            fill="#F8F4FC"
            fontFamily="Space Grotesk, sans-serif"
            fontSize="15"
            fontWeight="700"
          >
            B
          </text>
        </svg>
      )

    case 'tailwind':
      return (
        <svg {...commonProps}>
          <path
            d="M10.5 13c1-3.3 3.1-4.9 6.3-4.9 4.2 0 4.7 3.1 6.8 3.6 1.4.4 2.6-.1 3.7-1.5-1 3.3-3.1 4.9-6.3 4.9-4.2 0-4.7-3.1-6.8-3.6-1.4-.4-2.6.1-3.7 1.5ZM4.7 20.5c1-3.3 3.1-4.9 6.3-4.9 4.2 0 4.7 3.1 6.8 3.6 1.4.4 2.6-.1 3.7-1.5-1 3.3-3.1 4.9-6.3 4.9-4.2 0-4.7-3.1-6.8-3.6-1.4-.4-2.6.1-3.7 1.5Z"
            stroke={color}
            strokeWidth="1.7"
            strokeLinejoin="round"
            fill="rgb(200 162 255 / 0.16)"
          />
        </svg>
      )

    case 'mui':
      return (
        <svg {...commonProps}>
          <path
            d="M5 9v11.5l5.5 3.2v-7.5L16 19.5l5.5-3.3v7.5l5.5-3.2V9L16 15.2 5 9Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="rgb(241 91 181 / 0.12)"
          />
        </svg>
      )

    case 'git':
      return (
        <svg {...commonProps}>
          <path
            d="M16 3.5 28.5 16 16 28.5 3.5 16 16 3.5Z"
            stroke={color}
            strokeWidth="1.9"
            strokeLinejoin="round"
            fill="rgb(241 91 181 / 0.12)"
          />
          <circle cx="13" cy="11.5" r="2" fill="#F8F4FC" />
          <circle cx="13" cy="20.5" r="2" fill="#F8F4FC" />
          <circle cx="20" cy="16" r="2" fill={color} />
          <path
            d="M13 13.5v5M14.6 12.6l3.8 2.3"
            stroke="#F8F4FC"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-6.5 w-6.5 text-[#F8F4FC] transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      )

    case 'vscode':
      return (
        <svg {...commonProps}>
          <path
            d="M22.5 5 11.5 16l11 11 4.5-2.2V7.2L22.5 5Z"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
            fill="rgb(155 93 229 / 0.16)"
          />
          <path
            d="M5 11.2 15.5 21M5 20.8 15.5 11"
            stroke="#F8F4FC"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M5 11.2v9.6"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )

    case 'postman':
      return (
        <svg {...commonProps}>
          <circle
            cx="16"
            cy="16"
            r="11.5"
            stroke={color}
            strokeWidth="1.9"
            fill="rgb(255 214 165 / 0.09)"
          />
          <path
            d="M11 20.5 20.5 11m0 0-5.8 1.2m5.8-1.2-1.2 5.8"
            stroke="#F8F4FC"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )

    default:
      return null
  }
}

export default function SkillCard({ skill, index = 0 }) {
  const statusInfo = skill.status ? STATUS_META[skill.status] : null

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5, rotateX: 3, rotateY: -3 }}
      style={{ transformPerspective: 800 }}
      className="group relative flex h-full flex-col items-center justify-between overflow-hidden rounded-2xl border border-[rgb(200_162_255/0.16)] bg-[rgb(21_16_32/0.62)] p-3.5 text-center shadow-[0_12px_32px_rgb(10_6_18/0.46),inset_0_1px_0_rgb(248_244_252/0.07)] backdrop-blur-xl transition-[border-color,box-shadow,background-color] duration-300 hover:border-[rgb(200_162_255/0.44)] hover:bg-[rgb(43_23_72/0.54)] hover:shadow-[0_18px_40px_rgb(10_6_18/0.62),0_0_28px_-8px_rgb(155_93_229/0.62)] sm:p-5"
    >
      {/* Subtle radial glow behind hovered card */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(65% 60% at 50% 24%, rgb(155 93 229 / 0.22) 0%, transparent 72%)',
        }}
      />

      {/* Top shimmer accent on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--soft-lavender), var(--nebula-pink), transparent)',
        }}
      />

      {/* Icon container */}
      <div className="relative z-10 flex h-13 w-13 items-center justify-center rounded-2xl border border-[rgb(200_162_255/0.2)] bg-[rgb(16_13_24/0.68)] shadow-[0_0_20px_-10px_rgb(155_93_229/0.65),inset_0_1px_0_rgb(248_244_252/0.08)] transition-all duration-300 group-hover:border-[rgb(200_162_255/0.42)] group-hover:shadow-[0_0_24px_-6px_rgb(155_93_229/0.75)] sm:h-14 sm:w-14">
        <TechLogo id={skill.id} color={skill.accentColor} />
      </div>

      {/* Name */}
      <h4 className="relative z-10 mt-3.5 font-heading text-sm font-semibold tracking-[0.01em] text-[var(--text-primary)] sm:text-[0.95rem]">
        {skill.name}
      </h4>

      {/* Optional honest learning status badge */}
      {statusInfo && (
        <span
          className={`relative z-10 mt-2.5 inline-flex max-w-full items-center gap-1 rounded-full border px-2 py-0.5 text-[9.5px] font-medium leading-tight tracking-[0.02em] whitespace-nowrap sm:gap-1.5 sm:px-2.5 sm:text-[11px] ${statusInfo.badgeClass}`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusInfo.dotClass}`}
          />
          <span>{statusInfo.label}</span>
        </span>
      )}
    </motion.div>
  )
}
