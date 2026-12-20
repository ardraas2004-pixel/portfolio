import { Component, Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Experience from './Experience'

function detectWebGLSupport() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

function getDeviceTier() {
  if (typeof window === 'undefined') return 'desktop'
  const width = window.innerWidth
  if (width < 640) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function CosmicFallback({ label = 'WebGL preview unavailable' }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--cosmic-black)]"
      aria-hidden="true"
    >
      {/* Subtle Cosmic Orchid radial ambience */}
      <div
        className="pointer-events-none absolute right-[8%] top-[24%] h-72 w-72 rounded-full opacity-55 blur-3xl sm:h-96 sm:w-96"
        style={{
          background:
            'radial-gradient(circle, rgba(155, 93, 229, 0.45) 0%, rgba(241, 91, 181, 0.2) 48%, transparent 74%)',
        }}
      />
      <div
        className="pointer-events-none absolute right-[16%] top-[34%] h-44 w-44 rounded-full border border-[rgb(200_162_255/0.22)] opacity-60 sm:h-64 sm:w-64"
        style={{
          boxShadow: '0 0 60px -12px rgba(155, 93, 229, 0.4)',
        }}
      />
      <div
        className="pointer-events-none absolute right-[12%] top-[30%] h-56 w-56 rounded-full border border-[rgb(241_91_181/0.16)] opacity-50 sm:h-80 sm:w-80"
        style={{ transform: 'rotate(-18deg) scaleY(0.45)' }}
      />
      <span className="sr-only">{label}</span>
    </div>
  )
}

function CosmicLoader() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center lg:justify-end lg:pr-[20%]"
      role="status"
      aria-label="Loading 3D scene"
    >
      <div className="relative flex h-16 w-16 items-center justify-center">
        <span className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-[var(--soft-lavender)] border-r-[var(--nebula-pink)]" />
        <span className="absolute inset-2 animate-pulse rounded-full bg-[rgb(155_93_229/0.22)] blur-sm" />
        <span className="h-2.5 w-2.5 rounded-full bg-[var(--champagne-gold)] shadow-[0_0_14px_rgba(255,214,165,0.85)]" />
      </div>
    </div>
  )
}

export default function PortfolioCanvas() {
  const [device, setDevice] = useState(getDeviceTier)
  const [webglReady] = useState(detectWebGLSupport)
  const [contextLost, setContextLost] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  const pointerRef = useRef({ x: 0, y: 0 })

  // Track responsive breakpoints without recreating Canvas
  useEffect(() => {
    const handleResize = () => setDevice(getDeviceTier())
    window.addEventListener('resize', handleResize, { passive: true })
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Track prefers-reduced-motion live
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleChange = (event) => setReducedMotion(event.matches)
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  // Smooth global pointer tracking with zero React state updates
  useEffect(() => {
    if (reducedMotion) {
      pointerRef.current.x = 0
      pointerRef.current.y = 0
      return undefined
    }

    const handlePointerMove = (event) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1
      const ny = -(event.clientY / window.innerHeight) * 2 + 1
      pointerRef.current.x = Math.max(-1, Math.min(1, nx))
      pointerRef.current.y = Math.max(-1, Math.min(1, ny))
    }

    const handlePointerLeave = () => {
      pointerRef.current.x = 0
      pointerRef.current.y = 0
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [reducedMotion])

  if (!webglReady || contextLost) {
    return (
      <CosmicFallback
        label={
          contextLost
            ? 'WebGL context lost — showing ambient Cosmic Orchid backdrop'
            : 'WebGL unavailable — showing ambient Cosmic Orchid backdrop'
        }
      />
    )
  }

  return (
    <div className="relative h-full w-full">
      {!sceneReady && <CosmicLoader />}

      <CanvasErrorBoundary
        fallback={<CosmicFallback label="3D scene failed to render" />}
      >
        <Suspense fallback={<CosmicLoader />}>
          <Canvas
            shadows={device === 'desktop'}
            dpr={device === 'mobile' ? [1, 1.5] : [1, 2]}
            camera={{ fov: 38, near: 0.1, far: 45, position: [0, 0.52, 6.15] }}
            gl={{
              antialias: true,
              alpha: false,
              powerPreference: 'high-performance',
            }}
            onCreated={({ gl }) => {
              setSceneReady(true)

              const canvas = gl.domElement
              const onLost = (event) => {
                event.preventDefault()
                setContextLost(true)
              }
              const onRestored = () => {
                setContextLost(false)
              }

              canvas.addEventListener('webglcontextlost', onLost, false)
              canvas.addEventListener('webglcontextrestored', onRestored, false)
            }}
          >
            <Experience
              device={device}
              reducedMotion={reducedMotion}
              pointerRef={pointerRef}
            />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  )
}
