import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Bounds, Center, useGLTF, ContactShadows } from '@react-three/drei'

function Model({ url }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} />
}

function ModelViewer({ url }) {
  return (
    <Canvas camera={{ position: [3, 2, 4], fov: 40 }} dpr={[1, 2]}>
      {/* light setting: one ambient light + two directional lights */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={2} />
      <directionalLight position={[-5, 3, -5]} intensity={0.8} color="#a78bfa" />

      <Suspense fallback={null}>
        {/* model should be in the center of the scene, otherwise it will be off-center */}
        <Bounds fit clip observe margin={1.3}>
          <Center>
            <Model url={url} />
          </Center>
        </Bounds>
        <ContactShadows position={[0, -1, 0]} opacity={0.5} blur={2.5} scale={10} />
      </Suspense>

      <OrbitControls autoRotate autoRotateSpeed={1.5} makeDefault />
    </Canvas>
  )
}

export default ModelViewer
