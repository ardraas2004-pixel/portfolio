import { useEffect, useMemo } from 'react'
import { CanvasTexture, SRGBColorSpace } from 'three'

function createScreenTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 640
  const ctx = canvas.getContext('2d')

  // Deep plum IDE backdrop
  const bg = ctx.createLinearGradient(0, 0, 1024, 640)
  bg.addColorStop(0, '#100D18')
  bg.addColorStop(0.55, '#19112A')
  bg.addColorStop(1, '#261442')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, 1024, 640)

  // Soft nebula bloom inside screen
  const glowA = ctx.createRadialGradient(780, 180, 20, 780, 180, 320)
  glowA.addColorStop(0, 'rgba(241, 91, 181, 0.28)')
  glowA.addColorStop(0.5, 'rgba(155, 93, 229, 0.14)')
  glowA.addColorStop(1, 'rgba(16, 13, 24, 0)')
  ctx.fillStyle = glowA
  ctx.fillRect(0, 0, 1024, 640)

  const glowB = ctx.createRadialGradient(220, 520, 10, 220, 520, 290)
  glowB.addColorStop(0, 'rgba(155, 93, 229, 0.24)')
  glowB.addColorStop(1, 'rgba(16, 13, 24, 0)')
  ctx.fillStyle = glowB
  ctx.fillRect(0, 0, 1024, 640)

  // Window chrome bar
  ctx.fillStyle = 'rgba(21, 16, 32, 0.85)'
  ctx.fillRect(0, 0, 1024, 48)
  ctx.fillStyle = 'rgba(200, 162, 255, 0.16)'
  ctx.fillRect(0, 48, 1024, 1.5)

  // Traffic dots in Cosmic Orchid palette
  const dots = [
    { x: 32, color: '#F15BB5' },
    { x: 56, color: '#FFD6A5' },
    { x: 80, color: '#C8A2FF' },
  ]
  dots.forEach((dot) => {
    ctx.beginPath()
    ctx.arc(dot.x, 24, 7, 0, Math.PI * 2)
    ctx.fillStyle = dot.color
    ctx.fill()
  })

  // Tab label
  ctx.font = '500 18px "Space Grotesk", "Segoe UI", sans-serif'
  ctx.fillStyle = '#C8BDD6'
  ctx.fillText('portfolio / Ardra.jsx', 118, 30)

  // Right status pill
  ctx.fillStyle = 'rgba(155, 93, 229, 0.24)'
  ctx.strokeStyle = 'rgba(200, 162, 255, 0.4)'
  ctx.lineWidth = 1.5
  roundRectPath(ctx, 845, 11, 150, 26, 13)
  ctx.fill()
  ctx.stroke()
  ctx.fillStyle = '#FFD6A5'
  ctx.font = '600 13px "Space Grotesk", sans-serif'
  ctx.fillText('● LIVE PREVIEW', 866, 29)

  // Subtle sidebar
  ctx.fillStyle = 'rgba(16, 13, 24, 0.42)'
  ctx.fillRect(0, 49, 64, 591)
  ctx.fillStyle = 'rgba(200, 162, 255, 0.12)'
  ctx.fillRect(64, 49, 1, 591)

  // Code lines
  const lines = [
    [
      { t: '01  ', c: '#5B4C73' },
      { t: 'import ', c: '#F15BB5' },
      { t: '{ Future } ', c: '#F8F4FC' },
      { t: 'from ', c: '#F15BB5' },
      { t: "'cosmic-web'", c: '#FFD6A5' },
    ],
    [{ t: '02  ', c: '#5B4C73' }],
    [
      { t: '03  ', c: '#5B4C73' },
      { t: 'const ', c: '#9B5DE5' },
      { t: 'developer', c: '#C8A2FF' },
      { t: ' = {', c: '#F8F4FC' },
    ],
    [
      { t: '04    ', c: '#5B4C73' },
      { t: 'name: ', c: '#C8BDD6' },
      { t: "'Ardra A S'", c: '#FFD6A5' },
      { t: ',', c: '#F8F4FC' },
    ],
    [
      { t: '05    ', c: '#5B4C73' },
      { t: 'role: ', c: '#C8BDD6' },
      { t: "'Full Stack Developer'", c: '#FFD6A5' },
      { t: ',', c: '#F8F4FC' },
    ],
    [
      { t: '06    ', c: '#5B4C73' },
      { t: 'stack: ', c: '#C8BDD6' },
      { t: "['React', 'Node', 'Three']", c: '#C8A2FF' },
      { t: ',', c: '#F8F4FC' },
    ],
    [
      { t: '07    ', c: '#5B4C73' },
      { t: 'focus: ', c: '#C8BDD6' },
      { t: "'Interactive UI'", c: '#F15BB5' },
    ],
    [
      { t: '08  ', c: '#5B4C73' },
      { t: '}', c: '#F8F4FC' },
    ],
    [{ t: '09  ', c: '#5B4C73' }],
    [
      { t: '10  ', c: '#5B4C73' },
      { t: 'export default ', c: '#F15BB5' },
      { t: 'function ', c: '#9B5DE5' },
      { t: 'Build', c: '#C8A2FF' },
      { t: '() {', c: '#F8F4FC' },
    ],
    [
      { t: '11    ', c: '#5B4C73' },
      { t: 'return ', c: '#F15BB5' },
      { t: '<Future ', c: '#C8A2FF' },
      { t: 'theme', c: '#FFD6A5' },
      { t: '="orchid" />', c: '#F8F4FC' },
    ],
    [
      { t: '12  ', c: '#5B4C73' },
      { t: '}', c: '#F8F4FC' },
    ],
  ]

  ctx.font = '500 22px "Cascadia Code", "Consolas", monospace'
  lines.forEach((segments, idx) => {
    let x = 92
    const y = 112 + idx * 38
    segments.forEach((seg) => {
      ctx.fillStyle = seg.c
      ctx.fillText(seg.t, x, y)
      x += ctx.measureText(seg.t).width
    })
  })

  // Floating glass preview card inside bottom-right of screen
  ctx.fillStyle = 'rgba(21, 16, 32, 0.72)'
  ctx.strokeStyle = 'rgba(200, 162, 255, 0.38)'
  ctx.lineWidth = 2
  roundRectPath(ctx, 680, 386, 294, 186, 18)
  ctx.fill()
  ctx.stroke()

  // Mini glowing orb graphic in card
  const orb = ctx.createRadialGradient(755, 476, 8, 755, 476, 56)
  orb.addColorStop(0, '#FFD6A5')
  orb.addColorStop(0.45, '#F15BB5')
  orb.addColorStop(0.8, '#9B5DE5')
  orb.addColorStop(1, 'rgba(155, 93, 229, 0)')
  ctx.fillStyle = orb
  ctx.beginPath()
  ctx.arc(755, 476, 56, 0, Math.PI * 2)
  ctx.fill()

  ctx.strokeStyle = 'rgba(200, 162, 255, 0.65)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.ellipse(755, 476, 50, 18, -0.35, 0, Math.PI * 2)
  ctx.stroke()

  ctx.fillStyle = '#F8F4FC'
  ctx.font = '700 22px "Space Grotesk", sans-serif'
  ctx.fillText('ARDRA.', 828, 466)
  ctx.fillStyle = '#C8BDD6'
  ctx.font = '400 15px "Inter", sans-serif'
  ctx.fillText('Web · 3D · UI', 828, 492)

  // Glowing bottom accent bar
  const bar = ctx.createLinearGradient(0, 628, 1024, 628)
  bar.addColorStop(0, '#9B5DE5')
  bar.addColorStop(0.5, '#C8A2FF')
  bar.addColorStop(0.82, '#F15BB5')
  bar.addColorStop(1, '#FFD6A5')
  ctx.fillStyle = bar
  ctx.fillRect(0, 630, 1024, 10)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function createKeyboardTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 256
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#120E1D'
  ctx.fillRect(0, 0, 512, 256)

  const rows = [
    { count: 14, h: 24, y: 18 },
    { count: 14, h: 34, y: 50 },
    { count: 13, h: 34, y: 92 },
    { count: 12, h: 34, y: 134 },
    { count: 10, h: 34, y: 176 },
  ]

  const marginX = 20
  const innerW = 512 - marginX * 2
  const gap = 6

  rows.forEach((row, rIdx) => {
    const keyW = (innerW - gap * (row.count - 1)) / row.count
    for (let i = 0; i < row.count; i += 1) {
      const x = marginX + i * (keyW + gap)
      const isAccent =
        (rIdx === 4 && i >= 3 && i <= 6) ||
        (rIdx === 0 && i === row.count - 1) ||
        (rIdx === 2 && i === 0)

      ctx.fillStyle = isAccent ? '#2B1748' : '#1B142C'
      ctx.strokeStyle = isAccent
        ? 'rgba(241, 91, 181, 0.52)'
        : 'rgba(200, 162, 255, 0.24)'
      ctx.lineWidth = 1.2
      roundRectPath(ctx, x, row.y, keyW, row.h, 5)
      ctx.fill()
      ctx.stroke()
    }
  })

  // Backlit space bar shimmer
  const spaceGlow = ctx.createLinearGradient(140, 224, 372, 224)
  spaceGlow.addColorStop(0, 'rgba(155, 93, 229, 0)')
  spaceGlow.addColorStop(0.5, 'rgba(200, 162, 255, 0.65)')
  spaceGlow.addColorStop(1, 'rgba(241, 91, 181, 0)')
  ctx.fillStyle = spaceGlow
  ctx.fillRect(140, 218, 232, 3)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function roundRectPath(ctx, x, y, width, height, radius) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}

export default function Laptop({ scale = 1, castShadow = true }) {
  const screenTexture = useMemo(() => createScreenTexture(), [])
  const keyboardTexture = useMemo(() => createKeyboardTexture(), [])

  useEffect(() => {
    return () => {
      screenTexture.dispose()
      keyboardTexture.dispose()
    }
  }, [screenTexture, keyboardTexture])

  const metalBodyProps = {
    color: '#191327',
    metalness: 0.86,
    roughness: 0.24,
  }

  const darkTrimProps = {
    color: '#100D18',
    metalness: 0.72,
    roughness: 0.36,
  }

  return (
    <group scale={scale} name="cosmic-laptop">
      {/* ==================== BASE CHASSIS ==================== */}
      <group position={[0, -0.34, 0]}>
        {/* Main dark metallic deck */}
        <mesh castShadow={castShadow} receiveShadow>
          <boxGeometry args={[3.26, 0.13, 2.18]} />
          <meshStandardMaterial {...metalBodyProps} />
        </mesh>

        {/* Tapered under-chassis for sleek silhouette */}
        <mesh position={[0, -0.075, 0]} castShadow={castShadow}>
          <boxGeometry args={[3.04, 0.04, 1.98]} />
          <meshStandardMaterial {...darkTrimProps} />
        </mesh>

        {/* Illuminated Cosmic Orchid front & side rim strips */}
        <mesh position={[0, 0.005, 1.094]}>
          <boxGeometry args={[3.14, 0.018, 0.012]} />
          <meshStandardMaterial
            color="#C8A2FF"
            emissive="#9B5DE5"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[-1.633, 0.005, 0]}>
          <boxGeometry args={[0.012, 0.018, 2.02]} />
          <meshStandardMaterial
            color="#9B5DE5"
            emissive="#9B5DE5"
            emissiveIntensity={1.65}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[1.633, 0.005, 0]}>
          <boxGeometry args={[0.012, 0.018, 2.02]} />
          <meshStandardMaterial
            color="#F15BB5"
            emissive="#F15BB5"
            emissiveIntensity={1.65}
            toneMapped={false}
          />
        </mesh>

        {/* Recessed keyboard surface */}
        <mesh position={[0, 0.068, -0.18]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.76, 1.18]} />
          <meshStandardMaterial
            map={keyboardTexture}
            emissiveMap={keyboardTexture}
            emissive="#C8A2FF"
            emissiveIntensity={0.95}
            roughness={0.42}
            metalness={0.3}
          />
        </mesh>

        {/* Trackpad hairline glow outline (sits just under glass trackpad) */}
        <mesh position={[0, 0.066, 0.68]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.01, 0.59]} />
          <meshStandardMaterial
            color="#C8A2FF"
            emissive="#9B5DE5"
            emissiveIntensity={1.1}
            transparent
            opacity={0.55}
            toneMapped={false}
          />
        </mesh>

        {/* Glass Trackpad */}
        <mesh position={[0, 0.068, 0.68]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.98, 0.56]} />
          <meshStandardMaterial
            color="#151020"
            metalness={0.9}
            roughness={0.14}
          />
        </mesh>

        {/* Tiny Champagne Gold thumb notch */}
        <mesh position={[0, 0.048, 1.095]}>
          <boxGeometry args={[0.42, 0.018, 0.012]} />
          <meshStandardMaterial
            color="#FFD6A5"
            emissive="#FFD6A5"
            emissiveIntensity={1.2}
            toneMapped={false}
          />
        </mesh>

        {/* Hinge connecting base and screen lid */}
        <mesh
          position={[0, 0.095, -1.04]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow={castShadow}
        >
          <cylinderGeometry args={[0.062, 0.062, 2.38, 24]} />
          <meshStandardMaterial color="#241B3B" metalness={0.9} roughness={0.22} />
        </mesh>

        {/* ==================== DISPLAY LID ==================== */}
        <group position={[0, 0.1, -1.03]} rotation={[-0.31, 0, 0]}>
          {/* Outer metallic lid shell */}
          <mesh position={[0, 1.04, 0]} castShadow={castShadow}>
            <boxGeometry args={[3.26, 2.08, 0.09]} />
            <meshStandardMaterial {...metalBodyProps} />
          </mesh>

          {/* Subtle glowing outer bezel rim (top / left / right) */}
          <mesh position={[0, 2.082, 0]}>
            <boxGeometry args={[3.2, 0.018, 0.098]} />
            <meshStandardMaterial
              color="#C8A2FF"
              emissive="#9B5DE5"
              emissiveIntensity={1.9}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[-1.634, 1.04, 0]}>
            <boxGeometry args={[0.016, 2.04, 0.096]} />
            <meshStandardMaterial
              color="#9B5DE5"
              emissive="#9B5DE5"
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[1.634, 1.04, 0]}>
            <boxGeometry args={[0.016, 2.04, 0.096]} />
            <meshStandardMaterial
              color="#F15BB5"
              emissive="#F15BB5"
              emissiveIntensity={1.6}
              toneMapped={false}
            />
          </mesh>

          {/* Inner dark glass bezel */}
          <mesh position={[0, 1.04, 0.047]}>
            <planeGeometry args={[3.14, 1.96]} />
            <meshStandardMaterial
              color="#0D0A14"
              metalness={0.85}
              roughness={0.12}
            />
          </mesh>

          {/* Glowing code editor display */}
          <mesh position={[0, 1.06, 0.05]}>
            <planeGeometry args={[2.98, 1.82]} />
            <meshStandardMaterial
              map={screenTexture}
              emissiveMap={screenTexture}
              emissive="#FFFFFF"
              emissiveIntensity={1.08}
              roughness={0.18}
              metalness={0.08}
            />
          </mesh>

          {/* Tiny webcam jewel dot */}
          <mesh position={[0, 2.0, 0.051]}>
            <sphereGeometry args={[0.018, 12, 12]} />
            <meshStandardMaterial
              color="#FFD6A5"
              emissive="#FFD6A5"
              emissiveIntensity={1.8}
              toneMapped={false}
            />
          </mesh>

          {/* Minimal glowing cosmic diamond emblem on lid back */}
          <mesh position={[0, 1.06, -0.05]} rotation={[0, 0, Math.PI / 4]}>
            <planeGeometry args={[0.34, 0.34]} />
            <meshStandardMaterial
              color="#C8A2FF"
              emissive="#9B5DE5"
              emissiveIntensity={1.4}
              transparent
              opacity={0.78}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>
    </group>
  )
}
