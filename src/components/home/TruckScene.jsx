import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Lightformer, RoundedBox } from '@react-three/drei'
import { useReducedMotion } from 'framer-motion'
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  CanvasTexture,
  CircleGeometry,
  CylinderGeometry,
  MathUtils,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  Quaternion,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
} from 'three'

const wheelPositions = [
  [-1.25, -0.25, -0.61],
  [-1.25, -0.25, 0.61],
  [-0.45, -0.25, -0.61],
  [-0.45, -0.25, 0.61],
  [1.35, -0.25, -0.61],
  [1.35, -0.25, 0.61],
]

const stripeItems = [-1, 1].map((side) => ({
  position: [-0.825, 0.8, side * 0.55],
  scale: [2.78, 0.055, 0.025],
}))

const sideWindowItems = [-1, 1].map((side) => ({
  position: [1.06, 1.34, side * 0.535],
  scale: [0.52, 0.36, 0.035],
}))

const mirrorItems = [-1, 1].map((side) => ({
  position: [1.52, 1.16, side * 0.67],
  scale: [0.16, 0.19, 0.1],
}))

const mirrorStemItems = [-1, 1].map((side) => ({
  position: [1.49, 1.08, side * 0.59],
  scale: [0.035, 0.2, 0.04],
}))

const grilleSlatItems = [0.57, 0.66, 0.75].map((y) => ({
  position: [2.33, y, 0],
  scale: [0.025, 0.025, 0.42],
}))

const headlightItems = [-1, 1].map((side) => ({
  position: [2.31, 0.48, side * 0.39],
  scale: [0.05, 0.13, 0.17],
}))

const rearLightItems = [-1, 1].map((side) => ({
  position: [-2.33, 0.53, side * 0.43],
  scale: [0.035, 0.13, 0.08],
}))

const logoItems = [-1, 1].map((side) => ({
  position: [-0.825, 1.21, side * 0.55],
  scale: [0.46, 0.24, 0.03],
}))

const logoMarkItems = [-1, 1].map((side) => ({
  position: [-0.905, 1.21, side * 0.57],
  scale: [0.11, 0.11, 0.018],
}))

const laneDashItems = [-1.65, -0.55, 0.55, 1.65].map((x) => ({
  position: [x, -0.54, 0.82],
  scale: [0.42, 0.018, 0.045],
}))

const mudguardPositions = wheelPositions.map(([x, y, z]) => [
  x,
  y + 0.01,
  z + Math.sign(z) * 0.1,
])

function createGroundTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(256, 256, 18, 256, 256, 254)

  gradient.addColorStop(0, 'rgba(20, 48, 90, 0.9)')
  gradient.addColorStop(0.42, 'rgba(20, 48, 90, 0.7)')
  gradient.addColorStop(0.78, 'rgba(20, 48, 90, 0.3)')
  gradient.addColorStop(1, 'rgba(11, 27, 51, 0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, canvas.width, canvas.height)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  return texture
}

function useSceneAssets() {
  return useMemo(() => {
    const materials = {
      trailer: new MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.45,
        metalness: 0.1,
      }),
      cab: new MeshPhysicalMaterial({
        color: '#ff8a1f',
        roughness: 0.3,
        metalness: 0.35,
        clearcoat: 0.6,
        clearcoatRoughness: 0.2,
      }),
      window: new MeshPhysicalMaterial({
        color: '#14305a',
        roughness: 0.05,
        metalness: 0.9,
        envMapIntensity: 1.5,
      }),
      chassis: new MeshStandardMaterial({
        color: '#0b1b33',
        roughness: 0.9,
        metalness: 0.05,
      }),
      tyre: new MeshStandardMaterial({
        color: '#0b1b33',
        roughness: 0.9,
        metalness: 0,
      }),
      rim: new MeshStandardMaterial({
        color: '#f6f8fb',
        metalness: 1,
        roughness: 0.25,
      }),
      fuelTank: new MeshStandardMaterial({
        color: '#5b6b82',
        metalness: 0.75,
        roughness: 0.35,
      }),
      grille: new MeshStandardMaterial({
        color: '#0b1b33',
        roughness: 0.72,
        metalness: 0.08,
      }),
      grilleSlat: new MeshStandardMaterial({
        color: '#5b6b82',
        roughness: 0.4,
        metalness: 0.65,
      }),
      headlight: new MeshStandardMaterial({
        color: '#fff1e0',
        emissive: '#fff1e0',
        emissiveIntensity: 2,
        toneMapped: false,
      }),
      rearLight: new MeshStandardMaterial({
        color: '#d64545',
        emissive: '#d64545',
        emissiveIntensity: 0.35,
      }),
      logo: new MeshStandardMaterial({
        color: '#14305a',
        roughness: 0.45,
        metalness: 0.12,
      }),
      logoMark: new MeshStandardMaterial({
        color: '#ff8a1f',
        roughness: 0.35,
        metalness: 0.2,
      }),
      mudguard: new MeshStandardMaterial({
        color: '#0b1b33',
        roughness: 0.88,
        metalness: 0,
      }),
      ground: new MeshStandardMaterial({
        color: '#ffffff',
        map: createGroundTexture(),
        roughness: 0.95,
        metalness: 0,
        transparent: true,
        depthWrite: false,
      }),
      laneDash: new MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.9,
        transparent: true,
        opacity: 0.58,
      }),
    }

    return {
      materials,
      geometries: {
        box: new BoxGeometry(1, 1, 1),
        tyre: new CylinderGeometry(0.288, 0.288, 0.176, 32),
        rim: new CylinderGeometry(0.216, 0.216, 0.044, 32),
        hub: new CylinderGeometry(0.112, 0.112, 0.06, 16),
        lug: new CylinderGeometry(0.0216, 0.0216, 0.032, 8),
        fuelTank: new CylinderGeometry(0.11, 0.11, 0.5, 12),
        mudguard: new TorusGeometry(0.312, 0.036, 5, 16, Math.PI),
        ground: new CircleGeometry(12, 64),
      },
    }
  }, [])
}

function InstancedBoxes({ items, geometry, material }) {
  const meshRef = useRef(null)
  const transform = useMemo(() => new Object3D(), [])

  useLayoutEffect(() => {
    if (!meshRef.current) return

    items.forEach((item, index) => {
      transform.position.set(...item.position)
      transform.rotation.set(...(item.rotation || [0, 0, 0]))
      transform.scale.set(...item.scale)
      transform.updateMatrix()
      meshRef.current.setMatrixAt(index, transform.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [items, transform])

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, items.length]}
      castShadow
      receiveShadow
    />
  )
}

function WheelSet({ geometries, materials, scrollTarget, animated }) {
  const tyreRef = useRef(null)
  const rimRef = useRef(null)
  const hubRef = useRef(null)
  const lugRef = useRef(null)
  const transform = useMemo(() => new Object3D(), [])
  const alignWheel = useMemo(
    () => new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), new Vector3(0, 0, 1)),
    [],
  )
  const spinAxis = useMemo(() => new Vector3(0, 1, 0), [])
  const spin = useMemo(() => new Quaternion(), [])
  const wheelQuaternion = useMemo(() => new Quaternion(), [])
  const wheelSpin = useRef(0)

  const updateWheelMatrices = useCallback((spinAngle) => {
    if (!tyreRef.current || !rimRef.current || !hubRef.current || !lugRef.current) return

    wheelPositions.forEach(([x, y, z], wheelIndex) => {
      spin.setFromAxisAngle(spinAxis, spinAngle)
      wheelQuaternion.copy(alignWheel).multiply(spin)
      transform.position.set(x, y, z)
      transform.quaternion.copy(wheelQuaternion)
      transform.scale.set(1, 1, 1)
      transform.updateMatrix()
      tyreRef.current.setMatrixAt(wheelIndex, transform.matrix)

      let faceIndex = wheelIndex * 2
      for (const side of [-1, 1]) {
        const faceZ = z + side * 0.0944
        transform.position.set(x, y, faceZ)
        transform.updateMatrix()
        rimRef.current.setMatrixAt(faceIndex, transform.matrix)

        transform.position.set(x, y, z + side * 0.1256)
        transform.updateMatrix()
        hubRef.current.setMatrixAt(faceIndex, transform.matrix)
        faceIndex += 1

        for (let lug = 0; lug < 5; lug += 1) {
          const angle = (lug * Math.PI * 2) / 5 + spinAngle
          transform.position.set(
            x + Math.cos(angle) * 0.164,
            y + Math.sin(angle) * 0.164,
            z + side * 0.1504,
          )
          transform.updateMatrix()
          lugRef.current.setMatrixAt(wheelIndex * 10 + (side === -1 ? 0 : 5) + lug, transform.matrix)
        }
      }
    })

    tyreRef.current.instanceMatrix.needsUpdate = true
    rimRef.current.instanceMatrix.needsUpdate = true
    hubRef.current.instanceMatrix.needsUpdate = true
    lugRef.current.instanceMatrix.needsUpdate = true
  }, [alignWheel, spin, spinAxis, transform, wheelQuaternion])

  useLayoutEffect(() => {
    updateWheelMatrices(0)
  }, [updateWheelMatrices])

  useFrame((state, delta) => {
    if (!animated) return
    const scrollSpin = scrollTarget.current.scrollY * 0.018
    const idleSpin = state.clock.elapsedTime * 0.14
    wheelSpin.current = MathUtils.damp(wheelSpin.current, scrollSpin + idleSpin, 5, delta)
    updateWheelMatrices(wheelSpin.current)
  })

  return (
    <>
      <instancedMesh ref={tyreRef} args={[geometries.tyre, materials.tyre, wheelPositions.length]} castShadow receiveShadow />
      <instancedMesh ref={rimRef} args={[geometries.rim, materials.rim, wheelPositions.length * 2]} castShadow receiveShadow />
      <instancedMesh ref={hubRef} args={[geometries.hub, materials.rim, wheelPositions.length * 2]} castShadow receiveShadow />
      <instancedMesh ref={lugRef} args={[geometries.lug, materials.rim, wheelPositions.length * 10]} castShadow />
    </>
  )
}

function Mudguards({ geometry, material }) {
  const meshRef = useRef(null)
  const transform = useMemo(() => new Object3D(), [])

  useLayoutEffect(() => {
    if (!meshRef.current) return

    mudguardPositions.forEach((position, index) => {
      transform.position.set(...position)
      transform.updateMatrix()
      meshRef.current.setMatrixAt(index, transform.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [transform])

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, mudguardPositions.length]}
      castShadow
      receiveShadow
    />
  )
}

function TruckBody({ assets, scale, rotationRef, scrollTarget, pointerTarget, animated }) {
  const { geometries, materials } = assets

  useFrame((state, delta) => {
    if (!animated || !rotationRef.current) return

    const pointerX = pointerTarget.current.x
    const pointerY = pointerTarget.current.y
    rotationRef.current.rotation.y = MathUtils.damp(
      rotationRef.current.rotation.y,
      scrollTarget.current.rotationY + pointerX * 0.055,
      4,
      delta,
    )
    rotationRef.current.rotation.z = MathUtils.damp(
      rotationRef.current.rotation.z,
      pointerY * -0.025,
      4,
      delta,
    )
    rotationRef.current.position.x = MathUtils.damp(
      rotationRef.current.position.x,
      pointerX * 0.12,
      4,
      delta,
    )
  })

  return (
    <group
      ref={rotationRef}
      scale={scale}
      rotation={[0, animated ? 0 : -0.58, 0]}
    >
      <group position={[0, -0.12, 0]}>
        <RoundedBox
          args={[2.99, 1.22, 1.06]}
          position={[-0.825, 0.99, 0]}
          radius={0.12}
          smoothness={4}
          castShadow
          receiveShadow
          material={materials.trailer}
        />
        <RoundedBox
          args={[4.05, 0.2, 0.82]}
          position={[0.06, 0.27, 0]}
          radius={0.09}
          smoothness={4}
          castShadow
          receiveShadow
          material={materials.chassis}
        />
        <RoundedBox
          args={[1.02, 1.28, 1.04]}
          position={[1.08, 1.02, 0]}
          radius={0.13}
          smoothness={4}
          castShadow
          receiveShadow
          material={materials.cab}
        />
        <RoundedBox
          args={[1, 0.46, 0.98]}
          position={[1.84, 0.59, 0]}
          radius={0.1}
          smoothness={4}
          castShadow
          receiveShadow
          material={materials.cab}
        />
        <RoundedBox
          args={[0.18, 0.2, 1.18]}
          position={[2.31, 0.29, 0]}
          radius={0.075}
          smoothness={4}
          castShadow
          receiveShadow
          material={materials.chassis}
        />

        <RoundedBox
          args={[0.045, 0.51, 0.78]}
          position={[1.6, 1.31, 0]}
          radius={0.02}
          smoothness={4}
          material={materials.window}
        />
        {sideWindowItems.map((item) => (
          <RoundedBox
            key={item.position[2]}
            args={item.scale}
            position={item.position}
            radius={0.015}
            smoothness={4}
            material={materials.window}
          />
        ))}

        <RoundedBox
          args={[0.045, 0.31, 0.52]}
          position={[2.27, 0.66, 0]}
          radius={0.02}
          smoothness={4}
          material={materials.grille}
        />
        <InstancedBoxes items={grilleSlatItems} geometry={geometries.box} material={materials.grilleSlat} />
        <InstancedBoxes items={headlightItems} geometry={geometries.box} material={materials.headlight} />
        <InstancedBoxes items={mirrorItems} geometry={geometries.box} material={materials.window} />
        <InstancedBoxes items={mirrorStemItems} geometry={geometries.box} material={materials.chassis} />
        <InstancedBoxes items={rearLightItems} geometry={geometries.box} material={materials.rearLight} />
        <InstancedBoxes items={stripeItems} geometry={geometries.box} material={materials.cab} />
        <InstancedBoxes items={logoItems} geometry={geometries.box} material={materials.logo} />
        <InstancedBoxes items={logoMarkItems} geometry={geometries.box} material={materials.logoMark} />
        <InstancedBoxes
          items={[{ position: [-2.325, 0.99, 0], scale: [0.02, 1.02, 0.018] }]}
          geometry={geometries.box}
          material={materials.grilleSlat}
        />

        <mesh
          geometry={geometries.fuelTank}
          material={materials.fuelTank}
          position={[0.45, -0.03, 0.54]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        />
      </group>

      <Mudguards geometry={geometries.mudguard} material={materials.mudguard} />
      <WheelSet
        geometries={geometries}
        materials={materials}
        scrollTarget={scrollTarget}
        animated={animated}
      />
    </group>
  )
}

function Ground({ assets }) {
  return (
    <>
      <mesh
        geometry={assets.geometries.ground}
        material={assets.materials.ground}
        position={[0, -0.56, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      />
      <InstancedBoxes
        items={laneDashItems}
        geometry={assets.geometries.box}
        material={assets.materials.laneDash}
      />
    </>
  )
}

function SceneContents({ reducedMotion, scale }) {
  const assets = useSceneAssets()
  const truckRef = useRef(null)
  const scrollTarget = useRef({ scrollY: 0, rotationY: -0.7 })
  const pointerTarget = useRef({ x: 0, y: 0 })
  const animated = !reducedMotion

  useEffect(() => {
    if (!animated) return undefined

    function updateScrollTarget() {
      const scrollY = window.scrollY
      const progress = MathUtils.clamp(scrollY / 700, 0, 1)
      scrollTarget.current.scrollY = scrollY
      scrollTarget.current.rotationY = -0.7 + progress * 1.6
    }

    function updatePointerTarget(event) {
      if (window.innerWidth < 900) {
        pointerTarget.current.x = 0
        pointerTarget.current.y = 0
        return
      }

      pointerTarget.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointerTarget.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }

    updateScrollTarget()
    window.addEventListener('scroll', updateScrollTarget, { passive: true })
    window.addEventListener('pointermove', updatePointerTarget, { passive: true })

    return () => {
      window.removeEventListener('scroll', updateScrollTarget)
      window.removeEventListener('pointermove', updatePointerTarget)
    }
  }, [animated])

  return (
    <>
      <color attach="background" args={['#0b1b33']} />
      <fog attach="fog" args={['#0b1b33', 7, 18]} />
      <ambientLight intensity={0.48} />
      <directionalLight
        position={[4, 7, 5]}
        intensity={2.6}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-4}
        shadow-bias={-0.00015}
      />
      <pointLight position={[-3, 2.5, -4]} color="#ff8a1f" intensity={0.65} distance={9} />

      <Environment resolution={64} frames={1}>
        <Lightformer
          form="rect"
          intensity={4}
          color="#ffffff"
          scale={[5, 3, 1]}
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#ff8a1f"
          scale={[4, 0.6, 1]}
          position={[-4, 1.5, 1]}
          rotation={[0, Math.PI / 2, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2}
          color="#14305a"
          scale={[4, 0.7, 1]}
          position={[4, 1.5, -1]}
          rotation={[0, -Math.PI / 2, 0]}
        />
      </Environment>

      <group position={[0, -0.26, 0]}>
        <Ground assets={assets} />
        <group position={[0, 0.18, 0]}>
          {reducedMotion ? (
            <TruckBody
              assets={assets}
              scale={scale}
              rotationRef={truckRef}
              scrollTarget={scrollTarget}
              pointerTarget={pointerTarget}
              animated={false}
            />
          ) : (
            <Float speed={0.9} rotationIntensity={0.035} floatIntensity={0.08}>
              <TruckBody
                assets={assets}
                scale={scale}
                rotationRef={truckRef}
                scrollTarget={scrollTarget}
                pointerTarget={pointerTarget}
                animated
              />
            </Float>
          )}
        </group>
        <ContactShadows
          position={[0.05, -0.545, 0]}
          opacity={0.34}
          scale={5.8}
          blur={2.2}
          far={2.8}
          resolution={256}
          frames={reducedMotion ? 1 : Infinity}
        />
      </group>
    </>
  )
}

function TruckScene({ isVisible, onContextLost }) {
  const shouldReduceMotion = useReducedMotion()
  const reducedMotion = shouldReduceMotion === true
  const [smallViewport, setSmallViewport] = useState(() => window.innerWidth < 900)
  const scale = smallViewport ? 0.91 : 0.99
  const handleContextLost = useCallback(() => onContextLost(), [onContextLost])
  const contextCleanupRef = useRef(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 899px)')
    const handleViewportChange = (event) => setSmallViewport(event.matches)
    setSmallViewport(mediaQuery.matches)
    mediaQuery.addEventListener('change', handleViewportChange)

    return () => mediaQuery.removeEventListener('change', handleViewportChange)
  }, [])

  const handleCanvasCreated = useCallback(({ gl }) => {
    const canvas = gl.domElement
    const handleLost = (event) => {
      event.preventDefault()
      handleContextLost()
    }

    canvas.addEventListener('webglcontextlost', handleLost)
    contextCleanupRef.current = () => canvas.removeEventListener('webglcontextlost', handleLost)
  }, [handleContextLost])

  useEffect(() => () => contextCleanupRef.current?.(), [])

  return (
    <Canvas
      camera={{ position: [0, 1.6, 8], fov: 35 }}
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: ACESFilmicToneMapping,
        outputColorSpace: SRGBColorSpace,
      }}
      shadows
      frameloop={reducedMotion ? 'demand' : isVisible ? 'always' : 'never'}
      onCreated={handleCanvasCreated}
    >
      <SceneContents
        reducedMotion={reducedMotion}
        scale={scale}
      />
    </Canvas>
  )
}

export default TruckScene
