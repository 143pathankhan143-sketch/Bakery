/** Warm bakery lighting: cozy ambient + key directional + accent points. */
export function BakeryLights({ shadowSize = 2048 }: { shadowSize?: number }) {
  return (
    <>
      <ambientLight intensity={0.45} color="#FFF1DC" />
      <hemisphereLight args={['#FFE7C2', '#6D4B34', 0.85]} />
      <directionalLight
        castShadow
        position={[4.5, 7, 4]}
        intensity={2.7}
        color="#FFD9A3"
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={9}
        shadow-camera-bottom={-3}
        shadow-camera-near={0.5}
        shadow-camera-far={24}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />
      {/* warm glow in front of the counter */}
      <pointLight position={[0, 3.1, 2.8]} intensity={15} color="#FFBB77" distance={12} decay={2} />
      {/* back-left orange rim */}
      <pointLight position={[-3.6, 3.2, -1.4]} intensity={8} color="#FFB066" distance={10} decay={2} />
    </>
  )
}
