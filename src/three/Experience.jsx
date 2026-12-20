import CosmicEnvironment from './environment/Environment'
import Lighting from './environment/Lighting'
import CameraRig from './controls/CameraRig'
import FloatingAnimation from './animations/FloatingAnimation'
import Laptop from './models/Laptop'

const LAYOUT_BY_DEVICE = {
  desktop: {
    heroCenter: [1.85, -0.05, 0],
    laptopOffsetY: 0.08,
    laptopScale: 0.88,
    amplitude: 0.13,
  },
  tablet: {
    heroCenter: [0.25, -0.78, -0.4],
    laptopOffsetY: 0.1,
    laptopScale: 0.72,
    amplitude: 0.1,
  },
  mobile: {
    heroCenter: [0, -1.25, -0.6],
    laptopOffsetY: 0.12,
    laptopScale: 0.56,
    amplitude: 0.08,
  },
}

export default function Experience({
  device = 'desktop',
  reducedMotion = false,
  pointerRef,
}) {
  const layout = LAYOUT_BY_DEVICE[device] ?? LAYOUT_BY_DEVICE.desktop
  const laptopPosition = [
    layout.heroCenter[0],
    layout.heroCenter[1] + layout.laptopOffsetY,
    layout.heroCenter[2],
  ]

  return (
    <>
      <Lighting device={device} />
      <CameraRig
        device={device}
        reducedMotion={reducedMotion}
        pointerRef={pointerRef}
      />

      <CosmicEnvironment
        device={device}
        heroCenter={layout.heroCenter}
        reducedMotion={reducedMotion}
      />

      <FloatingAnimation
        position={laptopPosition}
        amplitude={layout.amplitude}
        speed={0.85}
        rotationIntensity={0.09}
        mouseTilt={device === 'mobile' ? 0.08 : 0.18}
        reducedMotion={reducedMotion}
        pointerRef={pointerRef}
      >
        <Laptop
          scale={layout.laptopScale}
          castShadow={device === 'desktop'}
        />
      </FloatingAnimation>
    </>
  )
}
