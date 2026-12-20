import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'

export default function FloatingAnimation({
  children,
  position = [0, 0, 0],
  amplitude = 0.14,
  speed = 0.9,
  rotationIntensity = 0.08,
  mouseTilt = 0.16,
  reducedMotion = false,
  pointerRef,
}) {
  const groupRef = useRef(null)

  useFrame((state, delta) => {
    const group = groupRef.current
    if (!group) return

    const dt = Math.min(delta, 0.05)

    if (reducedMotion) {
      group.position.x = position[0]
      group.position.y = position[1]
      group.position.z = position[2]
      group.rotation.x = MathUtils.damp(group.rotation.x, 0.06, 4, dt)
      group.rotation.y = MathUtils.damp(group.rotation.y, -0.22, 4, dt)
      group.rotation.z = MathUtils.damp(group.rotation.z, 0, 4, dt)
      return
    }

    const t = state.clock.getElapsedTime()
    const px = pointerRef?.current?.x ?? state.pointer.x
    const py = pointerRef?.current?.y ?? state.pointer.y

    const targetY = position[1] + Math.sin(t * speed) * amplitude
    const targetRotX = 0.06 + Math.sin(t * speed * 0.65) * rotationIntensity * 0.45 - py * mouseTilt * 0.55
    const targetRotY = -0.22 + Math.sin(t * speed * 0.45) * rotationIntensity + px * mouseTilt
    const targetRotZ = Math.cos(t * speed * 0.5) * rotationIntensity * 0.25 - px * mouseTilt * 0.18

    group.position.x = MathUtils.damp(group.position.x, position[0], 4, dt)
    group.position.y = MathUtils.damp(group.position.y, targetY, 4, dt)
    group.position.z = MathUtils.damp(group.position.z, position[2], 4, dt)

    group.rotation.x = MathUtils.damp(group.rotation.x, targetRotX, 3.2, dt)
    group.rotation.y = MathUtils.damp(group.rotation.y, targetRotY, 3.2, dt)
    group.rotation.z = MathUtils.damp(group.rotation.z, targetRotZ, 3.2, dt)
  })

  return (
    <group ref={groupRef} position={position}>
      {children}
    </group>
  )
}
