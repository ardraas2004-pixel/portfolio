import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

const VALID_IDS = new Set(NAV_ITEMS.map((item) => item.id))

function getInitialActiveSection() {
  if (typeof window === 'undefined') return 'home'
  const hashId = window.location.hash.replace('#', '').trim()
  return VALID_IDS.has(hashId) ? hashId : 'home'
}

export default function Navbar() {
  const [activeSection, setActiveSection] = useState(getInitialActiveSection)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const menuButtonRef = useRef(null)
  const desktopLinkRefs = useRef([])
  const mobileLinkRefs = useRef([])
  const isManualScrollRef = useRef(false)
  const manualScrollTimerRef = useRef(null)

  const closeMenu = useCallback((returnFocus = false) => {
    setIsMenuOpen(false)
    if (returnFocus) {
      requestAnimationFrame(() => menuButtonRef.current?.focus())
    }
  }, [])

  const scrollToSection = useCallback(
    (id) => {
      setActiveSection(id)
      isManualScrollRef.current = true
      window.clearTimeout(manualScrollTimerRef.current)
      manualScrollTimerRef.current = window.setTimeout(() => {
        isManualScrollRef.current = false
      }, 900)

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      const behavior = prefersReducedMotion ? 'auto' : 'smooth'

      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior, block: 'start' })
      } else if (id === 'home') {
        window.scrollTo({ top: 0, behavior })
      }

      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, '', `#${id}`)
      }

      closeMenu(false)
    },
    [closeMenu],
  )

  const handleLinkClick = useCallback(
    (event, id) => {
      event.preventDefault()
      scrollToSection(id)
    },
    [scrollToSection],
  )

  const handleDesktopKeyDown = useCallback((event, index) => {
    const lastIndex = NAV_ITEMS.length - 1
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
      desktopLinkRefs.current[nextIndex]?.focus()
    }
  }, [])

  const handleMobileKeyDown = useCallback(
    (event, index) => {
      const lastIndex = NAV_ITEMS.length - 1
      let nextIndex = null

      if (event.key === 'ArrowDown') {
        nextIndex = index === lastIndex ? 0 : index + 1
      } else if (event.key === 'ArrowUp') {
        nextIndex = index === 0 ? lastIndex : index - 1
      } else if (event.key === 'Home') {
        nextIndex = 0
      } else if (event.key === 'End') {
        nextIndex = lastIndex
      } else if (event.key === 'Escape') {
        event.preventDefault()
        closeMenu(true)
        return
      }

      if (nextIndex !== null) {
        event.preventDefault()
        mobileLinkRefs.current[nextIndex]?.focus()
      }
    },
    [closeMenu],
  )

  // Track scroll depth for enhanced glass contrast over 3D hero / page content
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Highlight active section as user scrolls through mounted sections
  useEffect(() => {
    const observedElements = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter(Boolean)

    if (observedElements.length === 0) return undefined

    const visibilityMap = new Map()

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrollRef.current) return

        entries.forEach((entry) => {
          visibilityMap.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          )
        })

        let bestId = null
        let bestRatio = 0

        visibilityMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio
            bestId = id
          }
        })

        if (bestId) {
          setActiveSection(bestId)
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    )

    observedElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  // Sync with browser hash navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hashId = window.location.hash.replace('#', '').trim()
      if (VALID_IDS.has(hashId)) {
        setActiveSection(hashId)
      }
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Close mobile menu on Escape, resize to desktop, and manage body scroll
  useEffect(() => {
    if (!isMenuOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeMenu(true)
      }
    }

    const desktopQuery = window.matchMedia('(min-width: 1024px)')
    const handleResize = (event) => {
      if (event.matches) {
        closeMenu(false)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = requestAnimationFrame(() => {
      const activeIndex = NAV_ITEMS.findIndex(
        (item) => item.id === activeSection,
      )
      const targetIndex = activeIndex >= 0 ? activeIndex : 0
      mobileLinkRefs.current[targetIndex]?.focus()
    })

    window.addEventListener('keydown', handleKeyDown)
    desktopQuery.addEventListener('change', handleResize)

    return () => {
      cancelAnimationFrame(focusTimer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      desktopQuery.removeEventListener('change', handleResize)
    }
  }, [isMenuOpen, activeSection, closeMenu])

  // Clear pending smooth-scroll timer on unmount
  useEffect(() => {
    return () => {
      window.clearTimeout(manualScrollTimerRef.current)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle translucent backdrop for tap-to-close on mobile */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => closeMenu(true)}
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-[rgb(16_13_24/0.58)] backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.header
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5 pointer-events-none"
      >
        <div
          className={`pointer-events-auto relative mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border px-4 sm:px-6 transition-all duration-300 ${
            isScrolled
              ? 'border-[rgb(200_162_255/0.26)] bg-[rgb(16_13_24/0.82)] shadow-[0_16px_44px_rgb(10_6_18/0.72),0_0_36px_-14px_rgb(155_93_229/0.45),inset_0_1px_0_rgb(248_244_252/0.1)] backdrop-blur-2xl'
              : 'border-[rgb(200_162_255/0.16)] bg-[rgb(21_16_32/0.58)] shadow-[0_12px_36px_rgb(10_6_18/0.52),0_0_28px_-16px_rgb(155_93_229/0.35),inset_0_1px_0_rgb(248_244_252/0.08)] backdrop-blur-xl'
          }`}
          style={{
            WebkitBackdropFilter: isScrolled
              ? 'blur(24px) saturate(155%)'
              : 'blur(18px) saturate(140%)',
          }}
        >
          {/* Subtle top cosmic shimmer line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px rounded-full"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgb(200 162 255 / 0.42), rgb(241 91 181 / 0.28), transparent)',
            }}
          />

          {/* Brand */}
          <a
            href="#home"
            onClick={(event) => handleLinkClick(event, 'home')}
            className="group relative inline-flex items-center rounded-full px-2 py-1 font-heading text-lg sm:text-xl font-semibold tracking-[0.14em] text-[var(--text-primary)] transition-all duration-300 hover:drop-shadow-[0_0_14px_rgb(200_162_255/0.55)]"
            aria-label="ARDRA. — Back to Home"
          >
            <span>ARDRA</span>
            <span
              className="cosmic-text-gradient transition-transform duration-300 group-hover:scale-125"
              aria-hidden="true"
            >
              .
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex lg:items-center"
          >
            <ul className="flex items-center gap-1" role="list">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeSection === item.id

                return (
                  <li key={item.id}>
                    <a
                      ref={(el) => {
                        desktopLinkRefs.current[index] = el
                      }}
                      href={`#${item.id}`}
                      onClick={(event) => handleLinkClick(event, item.id)}
                      onKeyDown={(event) => handleDesktopKeyDown(event, index)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`group relative inline-flex items-center justify-center rounded-full px-3.5 py-2 font-heading text-sm font-medium tracking-[0.02em] transition-colors duration-250 ${
                        isActive
                          ? 'text-[var(--soft-lavender)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {/* Active soft lavender pill indicator */}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 34,
                            mass: 0.7,
                          }}
                          className="absolute inset-0 -z-10 rounded-full border border-[rgb(200_162_255/0.34)] bg-[rgb(155_93_229/0.18)] shadow-[0_0_20px_-6px_rgb(155_93_229/0.65),inset_0_1px_0_rgb(248_244_252/0.12)]"
                        />
                      )}

                      {/* Subtle hover glow */}
                      {!isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 rounded-full bg-[rgb(200_162_255/0)] opacity-0 shadow-[0_0_18px_-8px_rgb(241_91_181/0)] transition-all duration-250 group-hover:bg-[rgb(43_23_72/0.55)] group-hover:opacity-100 group-hover:shadow-[0_0_18px_-6px_rgb(155_93_229/0.45)]"
                        />
                      )}

                      <span className="relative z-10">{item.label}</span>

                      {/* Soft lavender underline glow on active item */}
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-dot"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 34,
                            mass: 0.7,
                          }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-4 bottom-1 h-[2px] rounded-full"
                          style={{
                            background:
                              'linear-gradient(90deg, transparent, var(--soft-lavender), var(--nebula-pink), transparent)',
                            boxShadow: '0 0 10px rgb(200 162 255 / 0.85)',
                          }}
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-cosmic-menu"
            aria-label={
              isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgb(200_162_255/0.22)] bg-[rgb(43_23_72/0.42)] text-[var(--text-primary)] transition-all duration-250 hover:border-[rgb(200_162_255/0.42)] hover:bg-[rgb(155_93_229/0.25)] hover:shadow-[0_0_20px_-6px_rgb(155_93_229/0.6)] lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.75 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.75 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  <X className="h-5 w-5 text-[var(--soft-lavender)]" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90, scale: 0.75 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.75 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              key="mobile-menu"
              id="mobile-cosmic-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto mx-auto mt-3 max-w-6xl overflow-hidden rounded-3xl border border-[rgb(200_162_255/0.24)] bg-[rgb(21_16_32/0.9)] p-3 shadow-[0_24px_60px_rgb(10_6_18/0.78),0_0_40px_-14px_rgb(155_93_229/0.45),inset_0_1px_0_rgb(248_244_252/0.09)] backdrop-blur-2xl lg:hidden"
              style={{
                WebkitBackdropFilter: 'blur(24px) saturate(155%)',
              }}
            >
              <ul className="flex flex-col gap-1" role="list">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeSection === item.id

                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.03,
                        duration: 0.24,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <a
                        ref={(el) => {
                          mobileLinkRefs.current[index] = el
                        }}
                        href={`#${item.id}`}
                        onClick={(event) => handleLinkClick(event, item.id)}
                        onKeyDown={(event) =>
                          handleMobileKeyDown(event, index)
                        }
                        aria-current={isActive ? 'location' : undefined}
                        className={`group flex min-h-12 items-center justify-between rounded-2xl border px-4 py-3 font-heading text-base font-medium tracking-[0.02em] transition-all duration-200 ${
                          isActive
                            ? 'border-[rgb(200_162_255/0.34)] bg-[rgb(155_93_229/0.18)] text-[var(--soft-lavender)] shadow-[0_0_24px_-10px_rgb(155_93_229/0.65)]'
                            : 'border-transparent text-[var(--text-secondary)] hover:border-[rgb(200_162_255/0.16)] hover:bg-[rgb(43_23_72/0.48)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full transition-all duration-200 ${
                            isActive
                              ? 'scale-100 bg-[var(--soft-lavender)] shadow-[0_0_12px_rgb(200_162_255/0.9)]'
                              : 'scale-75 bg-[var(--cosmic-orchid)] opacity-0 group-hover:scale-100 group-hover:opacity-60'
                          }`}
                        />
                      </a>
                    </motion.li>
                  )
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>
    </MotionConfig>
  )
}
