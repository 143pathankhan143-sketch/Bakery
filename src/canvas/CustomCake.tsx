import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { makeWoodTexture, prand } from './woodTexture'
import { CAKE_FLAVORS, CAKE_FROSTINGS, CAKE_SIZES } from '../data/cakeStudio'

export interface CustomCakeProps {
  flavor: string
  size: string
  frosting: string
  toppings: string[]
  calm?: boolean
}

const SPRINKLE_COLORS = ['#FFFCF6', '#D99A45', '#C87539', '#E8756A', '#7FB369']

/**
 * Live, buildable cake — the 3D counterpart of the Make Your Own Cake studio.
 * Procedural geometry only; sponge/frosting colors smoothly lerp toward the
 * selected options and the cake slowly rotates (skipped in calm mode).
 */
export function CustomCake({ flavor, size, frosting, toppings, calm = false }: CustomCakeProps) {
  const group = useRef<THREE.Group>(null)
  const wood = useMemo(() => makeWoodTexture(), [])

  const flavorDef = CAKE_FLAVORS.find((f) => f.id === flavor) ?? CAKE_FLAVORS[0]!
  const sizeDef = CAKE_SIZES.find((s) => s.id === size) ?? CAKE_SIZES[1]!
  const frostingDef = CAKE_FROSTINGS.find((s) => s.id === frosting) ?? CAKE_FROSTINGS[0]!
  const drizzleContrast = frosting === 'chocolate' ? '#D99A45' : '#2A140B'

  // Shared materials — every tier smoothly lerps toward the selected options.
  // Initialised with the current spec (so a calm/static frame renders correct).
  const spongeMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: flavorDef.sponge, roughness: 0.58 }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  )
  const frostMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: frostingDef.color, roughness: 0.35 }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  )
  const drizzleMaterial = useMemo(
    () => new THREE.MeshStandardMaterial({ color: drizzleContrast, roughness: 0.3, metalness: 0.1 }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  )

  // Drizzle contrast: caramel on chocolate glaze, dark chocolate otherwise.
  const targets = useMemo(
    () => ({
      sponge: new THREE.Color(flavorDef.sponge),
      frost: new THREE.Color(frostingDef.color),
      drizzle: new THREE.Color(drizzleContrast),
    }),
    [flavorDef, frostingDef, drizzleContrast],
  )

  const sprinkles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        x: (prand(i * 3 + 1) - 0.5) * 0.58,
        z: (prand(i * 5 + 2) - 0.5) * 0.58,
        rot: prand(i * 7 + 3) * Math.PI,
        color: SPRINKLE_COLORS[i % SPRINKLE_COLORS.length],
      })),
    [],
  )

  const has = (id: string) => toppings.includes(id)

  useFrame((_, delta) => {
    if (calm) {
      // static-frame mode (reduced motion / demand loop): set colors directly
      spongeMaterial.color.copy(targets.sponge)
      frostMaterial.color.copy(targets.frost)
      drizzleMaterial.color.copy(targets.drizzle)
    } else {
      const k = 1 - Math.exp(-6 * delta)
      spongeMaterial.color.lerp(targets.sponge, k)
      frostMaterial.color.lerp(targets.frost, k)
      drizzleMaterial.color.lerp(targets.drizzle, k)
    }
    if (!calm && group.current) group.current.rotation.y += delta * 0.32
  })

  return (
    <group position={[0, 0, 0]}>
      {/* pedestal */}
      <mesh castShadow receiveShadow position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.66, 0.74, 0.1, 32]} />
        <meshStandardMaterial color="#3B1F11" roughness={0.42} metalness={0.08} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.27, 0]}>
        <cylinderGeometry args={[0.33, 0.4, 0.35, 24]} />
        <meshStandardMaterial map={wood} roughness={0.62} />
      </mesh>
      <mesh castShadow receiveShadow position={[0, 0.5, 0]}>
        <cylinderGeometry args={[1.06, 0.94, 0.16, 40]} />
        <meshStandardMaterial map={wood} roughness={0.6} />
      </mesh>
      {/* gold rim on the plate */}
      <mesh position={[0, 0.585, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.0, 0.028, 10, 44]} />
        <meshStandardMaterial color="#D99A45" metalness={0.65} roughness={0.32} />
      </mesh>

      {/* the cake — scales with the selected size */}
      <group ref={group} position={[0, 0.58, 0]} scale={sizeDef.scale}>
        {/* base tier */}
        <mesh castShadow receiveShadow position={[0, 0.29, 0]} material={spongeMaterial}>
          <cylinderGeometry args={[0.8, 0.86, 0.58, 30]} />
        </mesh>
        {/* base frosting */}
        <mesh castShadow position={[0, 0.6, 0]} material={frostMaterial}>
          <cylinderGeometry args={[0.84, 0.8, 0.11, 30]} />
        </mesh>
        {/* drizzle ring between tiers */}
        {has('chocolate-drizzle') && (
          <mesh castShadow position={[0, 0.7, 0]} rotation={[Math.PI / 2, 0, 0]} material={drizzleMaterial}>
            <torusGeometry args={[0.52, 0.05, 10, 30]} />
          </mesh>
        )}
        {/* top tier */}
        <mesh castShadow receiveShadow position={[0, 0.85, 0]} material={spongeMaterial}>
          <cylinderGeometry args={[0.5, 0.56, 0.36, 26]} />
        </mesh>
        {/* top frosting */}
        <mesh castShadow position={[0, 1.04, 0]} material={frostMaterial}>
          <cylinderGeometry args={[0.54, 0.5, 0.1, 26]} />
        </mesh>

        {/* drizzle circle on top */}
        {has('chocolate-drizzle') && (
          <mesh castShadow position={[0, 1.105, 0]} rotation={[Math.PI / 2, 0, 0]} material={drizzleMaterial}>
            <torusGeometry args={[0.33, 0.045, 9, 28]} />
          </mesh>
        )}

        {/* sprinkles */}
        {has('sprinkles') &&
          sprinkles.map((s, i) => (
            <mesh key={i} castShadow position={[s.x, 1.1, s.z]} rotation={[0, s.rot, 0]}>
              <boxGeometry args={[0.085, 0.028, 0.05]} />
              <meshStandardMaterial color={s.color} roughness={0.4} />
            </mesh>
          ))}

        {/* strawberries */}
        {has('strawberries') &&
          [0.4, 2.4, 4.5].map((ang, i) => (
            <group key={i} position={[Math.cos(ang) * 0.27, 1.12, Math.sin(ang) * 0.27]}>
              <mesh castShadow>
                <sphereGeometry args={[0.085, 12, 12]} />
                <meshStandardMaterial color="#E0342B" roughness={0.28} />
              </mesh>
              <mesh castShadow position={[0, 0.07, 0]}>
                <coneGeometry args={[0.05, 0.07, 8]} />
                <meshStandardMaterial color="#3E5A33" roughness={0.5} />
              </mesh>
            </group>
          ))}

        {/* blueberries */}
        {has('blueberries') &&
          [1.1, 2.1, 3.3, 5.0].map((ang, i) => (
            <mesh key={i} castShadow position={[Math.cos(ang) * 0.24, 1.12, Math.sin(ang) * 0.24]}>
              <sphereGeometry args={[0.055, 10, 10]} />
              <meshStandardMaterial color="#46557C" roughness={0.35} />
            </mesh>
          ))}

        {/* cherry */}
        {has('cherry') && (
          <group position={[0, 1.18, 0]}>
            <mesh castShadow>
              <sphereGeometry args={[0.12, 14, 14]} />
              <meshStandardMaterial color="#C1272D" roughness={0.22} />
            </mesh>
            <mesh castShadow position={[0.04, 0.16, 0]} rotation={[0, 0, 0.35]}>
              <cylinderGeometry args={[0.016, 0.02, 0.24, 6]} />
              <meshStandardMaterial color="#3E5A33" roughness={0.5} />
            </mesh>
          </group>
        )}
      </group>
    </group>
  )
}
