import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'

function DeliveryModel({ isVisible, palette }) {
  const riderRef = useRef(null)
  const wheelsRef = useRef(null)

  useFrame((state, delta) => {
    if (!isVisible) return
    if (riderRef.current) {
      riderRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.25) * 0.05
    }
    if (wheelsRef.current) wheelsRef.current.rotation.z -= delta * 1.8
  })

  return (
    <group position={[0, -0.2, 0]}>
      <mesh position={[0, -0.95, 0]}>
        <boxGeometry args={[7, 0.12, 1.8]} />
        <meshStandardMaterial color={palette.navy700} />
      </mesh>
      <mesh position={[0, -0.87, 0.92]}>
        <boxGeometry args={[7, 0.02, 0.08]} />
        <meshBasicMaterial color={palette.accent} />
      </mesh>

      <group ref={riderRef}>
        <group ref={wheelsRef}>
          <mesh position={[-0.8, -0.58, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.35, 0.35, 0.14, 12]} />
            <meshStandardMaterial color={palette.navy900} />
          </mesh>
          <mesh position={[0.8, -0.58, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.35, 0.35, 0.14, 12]} />
            <meshStandardMaterial color={palette.navy900} />
          </mesh>
        </group>
        <mesh position={[0, -0.2, 0]} rotation={[0, 0, -0.18]}>
          <boxGeometry args={[1.6, 0.12, 0.12]} />
          <meshStandardMaterial color={palette.accent} />
        </mesh>
        <mesh position={[0.55, 0.05, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[0.12, 1.15, 0.12]} />
          <meshStandardMaterial color={palette.navy700} />
        </mesh>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[0.35, 0.7, 0.3]} />
          <meshStandardMaterial color={palette.navy700} />
        </mesh>
        <mesh position={[0, 0.95, 0]}>
          <sphereGeometry args={[0.24, 10, 8]} />
          <meshStandardMaterial color={palette.accent} />
        </mesh>
        <mesh position={[0.2, 0.56, 0]} rotation={[0, 0, -0.8]}>
          <boxGeometry args={[0.12, 0.65, 0.12]} />
          <meshStandardMaterial color={palette.navy900} />
        </mesh>
        <mesh position={[0.58, 0.86, 0]}>
          <boxGeometry args={[0.48, 0.42, 0.48]} />
          <meshStandardMaterial color={palette.accent} />
        </mesh>
        <mesh position={[0.58, 1.25, 0]}>
          <boxGeometry args={[0.48, 0.3, 0.48]} />
          <meshStandardMaterial color={palette.navy700} />
        </mesh>
        <mesh position={[0.58, 1.54, 0]}>
          <boxGeometry args={[0.48, 0.22, 0.48]} />
          <meshStandardMaterial color={palette.accent} />
        </mesh>
      </group>
    </group>
  )
}

function DeliverySceneCanvas({ isVisible, onContextLost }) {
  const palette = useMemo(() => {
    const styles = getComputedStyle(document.documentElement)
    return {
      accent: styles.getPropertyValue('--accent').trim(),
      navy700: styles.getPropertyValue('--navy-700').trim(),
      navy900: styles.getPropertyValue('--navy-900').trim(),
    }
  }, [])

  function handleCreated({ gl }) {
    gl.domElement.addEventListener('webglcontextlost', (event) => {
      event.preventDefault()
      onContextLost()
    }, { once: true })
  }

  return (
    <Canvas
      aria-hidden="true"
      camera={{ position: [0, 1.1, 6.2], fov: 34 }}
      dpr={[1, 1.5]}
      frameloop={isVisible ? 'always' : 'never'}
      gl={{ antialias: true, powerPreference: 'low-power' }}
      onCreated={handleCreated}
    >
      <ambientLight intensity={1.8} />
      <directionalLight position={[2, 4, 4]} intensity={1.5} />
      <DeliveryModel isVisible={isVisible} palette={palette} />
    </Canvas>
  )
}

export default DeliverySceneCanvas
