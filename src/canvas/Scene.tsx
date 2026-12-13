import { Canvas } from '@react-three/fiber'
import { Sparkles } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { CameraRig } from './CameraRig'
import { BakeryLights } from './BakeryLights'
import { CustomCake } from './CustomCake'
import type { CustomCakeSpec } from '../data/cakeStudio'

export interface SceneProps {
  reduceMotion: boolean
  isMobile: boolean
  paused: boolean
  cake: CustomCakeSpec
}

/**
 * Procedural 3D "Make Your Own Cake" studio — no external models, all geometry built-in.
 * The cake re-renders live as the user picks options in the builder panel.
 */
export default function Scene({ reduceMotion, isMobile, paused, cake }: SceneProps) {
  const calm = reduceMotion

  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={
        isMobile
          ? { position: [0, 3.6, 10.6], fov: 47, near: 0.1, far: 60 }
          : { position: [0, 2.7, 7.4], fov: 36, near: 0.1, far: 60 }
      }
      gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
      frameloop={calm || paused ? 'demand' : 'always'}
      style={{ position: 'absolute', inset: 0 }}
    >
      <color attach="background" args={['#F1DFC2']} />
      <fog attach="fog" args={['#F1DFC2', 13, 30]} />

      <CameraRig calm={calm} />
      <BakeryLights shadowSize={isMobile ? 1024 : 2048} />

      {/* warm ground */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[24, 48]} />
        <meshStandardMaterial color="#E5CFB0" roughness={0.96} />
      </mesh>

      {/* the buildable cake */}
      <CustomCake
        flavor={cake.flavor}
        size={cake.size}
        frosting={cake.frosting}
        toppings={cake.toppings}
        calm={calm}
      />

      {/* warm floating dust (desktop only) */}
      {!isMobile && !calm && (
        <Sparkles
          count={110}
          scale={[8, 4, 5]}
          position={[0, 2.4, 0.2]}
          size={3.4}
          speed={0.3}
          opacity={0.62}
          color="#EFBE74"
          noise={1.6}
        />
      )}

      {/* post-processing (desktop only) */}
      {!isMobile && !calm && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.24} luminanceThreshold={1.0} luminanceSmoothing={0.5} mipmapBlur />
          <Vignette offset={0.2} darkness={0.5} eskil={false} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
