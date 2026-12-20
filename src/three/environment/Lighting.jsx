import { Environment as DreiEnvironment, Lightformer } from '@react-three/drei'

export default function Lighting({ device = 'desktop' }) {
  const isDesktop = device === 'desktop'
  const isMobile = device === 'mobile'

  return (
    <>
      {/* Subtle cosmic ambient fill */}
      <ambientLight intensity={0.34} color="#C8A2FF" />

      {/* Atmospheric plum & lavender sky/ground hemisphere */}
      <hemisphereLight
        color="#C8A2FF"
        groundColor="#151020"
        intensity={0.78}
      />

      {/* Soft primary key light with gentle champagne warmth */}
      <directionalLight
        position={[4.5, 6.2, 5.2]}
        intensity={1.55}
        color="#F8F4FC"
        castShadow={isDesktop}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
        shadow-radius={4}
      >
        {isDesktop && (
          <orthographicCamera attach="shadow-camera" args={[-6, 6, 6, -6, 1, 18]} />
        )}
      </directionalLight>

      {/* Cosmic Orchid rim light sculpting the laptop silhouette */}
      <pointLight
        position={[-4.2, 2.8, -2.5]}
        intensity={isMobile ? 22 : 34}
        distance={14}
        decay={2}
        color="#9B5DE5"
      />

      {/* Nebula Pink atmospheric highlight */}
      <pointLight
        position={[4.8, 0.8, 1.8]}
        intensity={isMobile ? 16 : 26}
        distance={12}
        decay={2}
        color="#F15BB5"
      />

      {/* Soft Champagne Gold kiss on the front metallic bevel */}
      <pointLight
        position={[1.4, 2.6, 4.2]}
        intensity={isMobile ? 8 : 14}
        distance={10}
        decay={2}
        color="#FFD6A5"
      />

      {/* Local procedural HDRI reflections — zero external network requests */}
      <DreiEnvironment resolution={isMobile ? 128 : 256} frames={1} environmentIntensity={0.68}>
        {/* Overhead lavender canopy */}
        <Lightformer
          form="ring"
          intensity={1.9}
          color="#C8A2FF"
          position={[0, 6, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={8}
        />
        {/* Left Cosmic Orchid strip */}
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#9B5DE5"
          position={[-6, 2, 2]}
          rotation={[0, Math.PI / 2.2, 0]}
          scale={[6, 3, 1]}
        />
        {/* Right Nebula Pink accent strip */}
        <Lightformer
          form="rect"
          intensity={2.1}
          color="#F15BB5"
          position={[6, 1.2, 1]}
          rotation={[0, -Math.PI / 2.2, 0]}
          scale={[5, 2.4, 1]}
        />
        {/* Warm Champagne Gold specular dot */}
        <Lightformer
          form="circle"
          intensity={1.8}
          color="#FFD6A5"
          position={[2.5, 4, 5]}
          scale={2.4}
        />
        {/* Deep Royal Purple floor bounce */}
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#2B1748"
          position={[0, -4, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[14, 14, 1]}
        />
      </DreiEnvironment>
    </>
  )
}
