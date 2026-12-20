import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { ContactShadows, Float, Sparkles } from '@react-three/drei'
import { CanvasTexture, DoubleSide, SRGBColorSpace } from 'three'

function createNebulaGlowTexture(innerColor, midColor) {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')

  const gradient = ctx.createRadialGradient(256, 256, 12, 256, 256, 256)
  gradient.addColorStop(0, innerColor)
  gradient.addColorStop(0.42, midColor)
  gradient.addColorStop(1, 'rgba(16, 13, 24, 0)')

  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 512, 512)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

function createSymbolTexture(symbol, accentColor, secondaryColor) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 160
  const ctx = canvas.getContext('2d')

  // Translucent cosmic glass card
  const cardBg = ctx.createLinearGradient(0, 0, 256, 160)
  cardBg.addColorStop(0, 'rgba(21, 16, 32, 0.78)')
  cardBg.addColorStop(1, 'rgba(43, 23, 72, 0.62)')
  ctx.fillStyle = cardBg
  drawRoundedRect(ctx, 12, 12, 232, 136, 28)
  ctx.fill()

  const border = ctx.createLinearGradient(12, 12, 244, 148)
  border.addColorStop(0, accentColor)
  border.addColorStop(1, secondaryColor)
  ctx.strokeStyle = border
  ctx.lineWidth = 4
  drawRoundedRect(ctx, 12, 12, 232, 136, 28)
  ctx.stroke()

  // Symbol text with soft glow
  ctx.shadowColor = accentColor
  ctx.shadowBlur = 18
  ctx.fillStyle = '#F8F4FC'
  ctx.font = '700 66px "Space Grotesk", "Cascadia Code", monospace'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(symbol, 128, 84)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function OrbitalRing({
  radius,
  tube = 0.014,
  rotation = [1.2, 0.2, 0],
  color = '#C8A2FF',
  emissive = '#9B5DE5',
  speed = 0.14,
  reducedMotion = false,
  opacity = 0.72,
}) {
  const ringRef = useRef(null)

  useFrame((_, delta) => {
    if (reducedMotion || !ringRef.current) return
    ringRef.current.rotation.z += Math.min(delta, 0.05) * speed
  })

  return (
    <group rotation={rotation}>
      <mesh ref={ringRef}>
        <torusGeometry args={[radius, tube, 16, 120]} />
        <meshStandardMaterial
          color={color}
          emissive={emissive}
          emissiveIntensity={1.2}
          transparent
          opacity={opacity}
          roughness={0.22}
          metalness={0.65}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}

function HolographicSymbol({
  texture,
  position,
  rotation = [0, 0, 0],
  scale = [0.76, 0.48, 1],
  reducedMotion = false,
}) {
  return (
    <Float
      speed={reducedMotion ? 0 : 1.4}
      rotationIntensity={reducedMotion ? 0 : 0.28}
      floatIntensity={reducedMotion ? 0 : 0.36}
    >
      <mesh position={position} rotation={rotation} scale={scale}>
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial
          map={texture}
          transparent
          depthWrite={false}
          side={DoubleSide}
        />
      </mesh>
    </Float>
  )
}

export default function CosmicEnvironment({
  device = 'desktop',
  heroCenter = [1.65, -0.08, 0],
  reducedMotion = false,
}) {
  const isMobile = device === 'mobile'
  const isTablet = device === 'tablet'
  const isDesktop = device === 'desktop'

  const platformRingRef = useRef(null)

  const nebulaPurple = useMemo(
    () =>
      createNebulaGlowTexture(
        'rgba(155, 93, 229, 0.32)',
        'rgba(43, 23, 72, 0.16)',
      ),
    [],
  )
  const nebulaPink = useMemo(
    () =>
      createNebulaGlowTexture(
        'rgba(241, 91, 181, 0.24)',
        'rgba(155, 93, 229, 0.09)',
      ),
    [],
  )
  const nebulaGold = useMemo(
    () =>
      createNebulaGlowTexture(
        'rgba(255, 214, 165, 0.14)',
        'rgba(241, 91, 181, 0.04)',
      ),
    [],
  )

  const symbolTextures = useMemo(
    () => ({
      code: createSymbolTexture('</>', '#C8A2FF', '#9B5DE5'),
      braces: createSymbolTexture('{ }', '#F15BB5', '#9B5DE5'),
      arrow: createSymbolTexture('=>', '#FFD6A5', '#F15BB5'),
    }),
    [],
  )

  useEffect(() => {
    return () => {
      nebulaPurple.dispose()
      nebulaPink.dispose()
      nebulaGold.dispose()
      symbolTextures.code.dispose()
      symbolTextures.braces.dispose()
      symbolTextures.arrow.dispose()
    }
  }, [nebulaPurple, nebulaPink, nebulaGold, symbolTextures])

  useFrame((_, delta) => {
    if (reducedMotion || !platformRingRef.current) return
    platformRingRef.current.rotation.z += Math.min(delta, 0.05) * 0.22
  })

  const platformScale = isMobile ? 0.62 : isTablet ? 0.82 : 1.0
  const platformY = isMobile ? -0.95 : isTablet ? -1.2 : -1.32

  return (
    <group>
      {/* Cosmic backdrop and atmospheric depth fog */}
      <color attach="background" args={['#100D18']} />
      <fog attach="fog" args={['#100D18', 11, 24]} />

      {/* Soft distant nebula glow billboards */}
      <mesh position={[heroCenter[0] + 0.4, 1.1, -6.2]}>
        <planeGeometry args={[12.5, 9.5]} />
        <meshBasicMaterial
          map={nebulaPurple}
          transparent
          depthWrite={false}
          opacity={0.9}
        />
      </mesh>
      <mesh position={[heroCenter[0] + 2.6, -0.5, -5.4]}>
        <planeGeometry args={[9.2, 8.2]} />
        <meshBasicMaterial
          map={nebulaPink}
          transparent
          depthWrite={false}
          opacity={0.85}
        />
      </mesh>
      {!isMobile && (
        <mesh position={[-3.2, -1.6, -6.8]}>
          <planeGeometry args={[8.5, 7.2]} />
          <meshBasicMaterial
            map={nebulaGold}
            transparent
            depthWrite={false}
            opacity={0.85}
          />
        </mesh>
      )}

      {/* Subtle cosmic stardust particles */}
      <Sparkles
        count={isMobile ? 42 : isTablet ? 72 : 108}
        scale={isMobile ? [10, 7, 7] : [15, 9, 10]}
        size={isMobile ? 1.5 : 1.9}
        speed={reducedMotion ? 0 : 0.28}
        opacity={0.62}
        color="#C8A2FF"
      />
      {!isMobile && (
        <Sparkles
          count={isTablet ? 20 : 34}
          scale={[13, 8, 9]}
          size={2.3}
          speed={reducedMotion ? 0 : 0.2}
          opacity={0.5}
          color="#F15BB5"
        />
      )}

      {/* Cluster centered around the floating laptop */}
      <group position={heroCenter}>
        {/* Subtle floating holographic platform beneath laptop */}
        <group position={[0, platformY, 0]} scale={platformScale}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.95, 2.25, 0.08, 64]} />
            <meshStandardMaterial
              color="#171026"
              metalness={0.78}
              roughness={0.28}
              transparent
              opacity={0.82}
            />
          </mesh>

          <mesh position={[0, 0.044, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.55, 1.59, 80]} />
            <meshStandardMaterial
              color="#C8A2FF"
              emissive="#9B5DE5"
              emissiveIntensity={1.6}
              side={DoubleSide}
              toneMapped={false}
            />
          </mesh>

          <mesh
            ref={platformRingRef}
            position={[0, 0.048, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[1.92, 1.97, 80]} />
            <meshStandardMaterial
              color="#F15BB5"
              emissive="#F15BB5"
              emissiveIntensity={1.3}
              transparent
              opacity={0.75}
              side={DoubleSide}
              toneMapped={false}
            />
          </mesh>

          <mesh position={[0, 0.046, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[2.22, 2.245, 80]} />
            <meshStandardMaterial
              color="#FFD6A5"
              emissive="#FFD6A5"
              emissiveIntensity={0.9}
              transparent
              opacity={0.55}
              side={DoubleSide}
              toneMapped={false}
            />
          </mesh>

          {/* Soft floor glow */}
          <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[5.4, 5.4]} />
            <meshBasicMaterial
              map={nebulaPurple}
              transparent
              depthWrite={false}
              opacity={0.55}
            />
          </mesh>
        </group>

        {/* Graceful tilted orbital rings around the laptop */}
        <OrbitalRing
          radius={isMobile ? 1.8 : isTablet ? 2.3 : 2.7}
          tube={0.011}
          rotation={[1.38, 0.28, -0.22]}
          color="#C8A2FF"
          emissive="#9B5DE5"
          speed={0.14}
          opacity={0.62}
          reducedMotion={reducedMotion}
        />
        <OrbitalRing
          radius={isMobile ? 2.15 : isTablet ? 2.75 : 3.25}
          tube={0.009}
          rotation={[1.15, -0.45, 0.35]}
          color="#F15BB5"
          emissive="#F15BB5"
          speed={-0.1}
          opacity={0.44}
          reducedMotion={reducedMotion}
        />
        {isDesktop && (
          <OrbitalRing
            radius={3.65}
            tube={0.006}
            rotation={[1.52, 0.14, 0.1]}
            color="#FFD6A5"
            emissive="#FFD6A5"
            speed={0.06}
            opacity={0.34}
            reducedMotion={reducedMotion}
          />
        )}

        {/* Floating purple planet with ring (upper right) */}
        <Float
          speed={reducedMotion ? 0 : 0.85}
          rotationIntensity={reducedMotion ? 0 : 0.18}
          floatIntensity={reducedMotion ? 0 : 0.3}
        >
          <group
            position={isMobile ? [1.55, 1.35, -1.6] : isTablet ? [2.35, 1.65, -2.0] : [2.85, 1.65, -2.2]}
            scale={isMobile ? 0.56 : isTablet ? 0.8 : 1}
          >
            <mesh>
              <sphereGeometry args={[0.56, 36, 36]} />
              <meshStandardMaterial
                color="#4E2A84"
                emissive="#9B5DE5"
                emissiveIntensity={0.28}
                metalness={0.35}
                roughness={0.5}
              />
            </mesh>
            <mesh rotation={[1.28, 0.38, -0.18]}>
              <torusGeometry args={[0.88, 0.025, 12, 64]} />
              <meshStandardMaterial
                color="#FFD6A5"
                emissive="#F15BB5"
                emissiveIntensity={0.75}
                transparent
                opacity={0.72}
              />
            </mesh>
          </group>
        </Float>

        {/* Secondary smaller lavender moon (lower left of cluster) */}
        <Float
          speed={reducedMotion ? 0 : 1.15}
          rotationIntensity={reducedMotion ? 0 : 0.2}
          floatIntensity={reducedMotion ? 0 : 0.28}
        >
          <mesh
            position={isMobile ? [-1.5, 1.05, -1.8] : isTablet ? [-2.15, 0.9, -1.8] : [-2.6, 1.15, -2.0]}
          >
            <sphereGeometry args={[isMobile ? 0.24 : 0.34, 28, 28]} />
            <meshStandardMaterial
              color="#9B5DE5"
              emissive="#C8A2FF"
              emissiveIntensity={0.26}
              metalness={0.32}
              roughness={0.42}
            />
          </mesh>
        </Float>

        {/* Distant deep plum planet for depth on tablet & desktop */}
        {!isMobile && (
          <Float
            speed={reducedMotion ? 0 : 0.65}
            floatIntensity={reducedMotion ? 0 : 0.18}
          >
            <mesh position={[2.25, -1.6, -2.9]}>
              <sphereGeometry args={[0.42, 28, 28]} />
              <meshStandardMaterial
                color="#2B1748"
                emissive="#F15BB5"
                emissiveIntensity={0.24}
                metalness={0.4}
                roughness={0.55}
              />
            </mesh>
          </Float>
        )}

        {/* Holographic programming symbol cards */}
        <HolographicSymbol
          texture={symbolTextures.code}
          position={isMobile ? [-1.3, 0.15, 0.4] : isTablet ? [-2.05, 0.35, 0.35] : [-2.35, 0.25, 0.45]}
          rotation={[0.06, 0.28, -0.05]}
          scale={isMobile ? [0.56, 0.36, 1] : [0.76, 0.48, 1]}
          reducedMotion={reducedMotion}
        />

        {!isMobile && (
          <HolographicSymbol
            texture={symbolTextures.braces}
            position={isTablet ? [2.15, 0.2, 0.3] : [2.45, 0.35, 0.4]}
            rotation={[0.04, -0.26, 0.06]}
            scale={[0.72, 0.46, 1]}
            reducedMotion={reducedMotion}
          />
        )}

        {isDesktop && (
          <HolographicSymbol
            texture={symbolTextures.arrow}
            position={[-1.45, 1.82, -0.5]}
            rotation={[-0.08, 0.18, 0.04]}
            scale={[0.64, 0.4, 1]}
            reducedMotion={reducedMotion}
          />
        )}

        {/* Subtle glowing geometric accents */}
        {!isMobile && (
          <>
            <Float
              speed={reducedMotion ? 0 : 1.6}
              rotationIntensity={reducedMotion ? 0 : 0.7}
              floatIntensity={reducedMotion ? 0 : 0.35}
            >
              <mesh position={[1.95, -0.82, 0.85]}>
                <octahedronGeometry args={[0.16, 0]} />
                <meshStandardMaterial
                  color="#FFD6A5"
                  emissive="#FFD6A5"
                  emissiveIntensity={1.15}
                  metalness={0.85}
                  roughness={0.18}
                  toneMapped={false}
                />
              </mesh>
            </Float>

            {isDesktop && (
              <Float
                speed={reducedMotion ? 0 : 1.25}
                rotationIntensity={reducedMotion ? 0 : 0.65}
                floatIntensity={reducedMotion ? 0 : 0.3}
              >
                <mesh position={[-2.05, -0.85, -0.5]}>
                  <icosahedronGeometry args={[0.2, 0]} />
                  <meshStandardMaterial
                    color="#C8A2FF"
                    emissive="#9B5DE5"
                    emissiveIntensity={1.1}
                    wireframe
                    toneMapped={false}
                  />
                </mesh>
              </Float>
            )}
          </>
        )}

        {/* Soft contact shadows on desktop */}
        {isDesktop && (
          <ContactShadows
            position={[0, platformY + 0.052, 0]}
            opacity={0.42}
            scale={6.2}
            blur={2.4}
            far={3.5}
            color="#0B0614"
          />
        )}
      </group>
    </group>
  )
}
