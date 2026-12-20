import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils, Vector3 } from 'three'

export default function CameraRig({
  device = 'desktop',
  reducedMotion = false,
  pointerRef,
}) {
  const lookTargetRef = useRef(new Vector3(0, 0, 0))

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const { camera } = state

    const isMobile = device === 'mobile'
    const isTablet = device === 'tablet'

    const baseX = isMobile ? 0 : isTablet ? 0.12 : 0.0
    const baseY = isMobile ? 0.72 : isTablet ? 0.65 : 0.52
    const baseZ = isMobile ? 8.3 : isTablet ? 7.2 : 6.15

    const lookX = isMobile ? 0 : isTablet ? 0.15 : 0.25
    const lookY = isMobile ? -0.45 : isTablet ? -0.15 : -0.05

    const strength = reducedMotion ? 0 : isMobile ? 0.18 : isTablet ? 0.34 : 0.52

    const px = pointerRef?.current?.x ?? state.pointer.x
    const py = pointerRef?.current?.y ?? state.pointer.y

    const targetX = baseX + px * strength
    const targetY = baseY + py * strength * 0.55

    camera.position.x = MathUtils.damp(camera.position.x, targetX, 2.6, dt)
    camera.position.y = MathUtils.damp(camera.position.y, targetY, 2.6, dt)
    camera.position.z = MathUtils.damp(camera.position.z, baseZ, 2.6, dt)

    lookTargetRef.current.x = MathUtils.damp(lookTargetRef.current.x, lookX, 3.0, dt)
    lookTargetRef.current.y = MathUtils.damp(lookTargetRef.current.y, lookY, 3.0, dt)
    lookTargetRef.current.z = 0

    camera.lookAt(lookTargetRef.current)
  })

  return null
}
