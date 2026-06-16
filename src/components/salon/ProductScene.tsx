import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows } from "@react-three/drei";
import { Suspense, useRef } from "react";
import * as THREE from "three";

function Bottle({ color }: { color: string }) {
  const g = useRef<THREE.Group>(null);
  useFrame((s) => {
    if (!g.current) return;
    g.current.rotation.y = s.clock.elapsedTime * 0.4 + (s.pointer.x * 0.4);
    g.current.rotation.x = s.pointer.y * 0.2;
  });
  return (
    <Float speed={1.4} floatIntensity={0.6} rotationIntensity={0.2}>
      <group ref={g}>
        <mesh castShadow>
          <cylinderGeometry args={[0.55, 0.7, 1.9, 48]} />
          <meshPhysicalMaterial
            color={color}
            metalness={0.4}
            roughness={0.12}
            transmission={0.3}
            thickness={0.6}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>
        <mesh position={[0, 1.15, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.4, 32]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.95} roughness={0.15} />
        </mesh>
        <mesh position={[0, 1.4, 0]}>
          <cylinderGeometry args={[0.35, 0.35, 0.08, 32]} />
          <meshStandardMaterial color="#c9a27a" metalness={1} roughness={0.08} />
        </mesh>
        <mesh position={[0, 0.1, 0.55]}>
          <planeGeometry args={[0.7, 0.5]} />
          <meshStandardMaterial color="#ffffff" opacity={0.9} transparent />
        </mesh>
      </group>
    </Float>
  );
}

export default function ProductScene({ color }: { color: string }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.4, 4], fov: 40 }}
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.4} />
        <spotLight position={[4, 6, 4]} intensity={2} angle={0.5} penumbra={1} color="#ffd6b3" castShadow />
        <spotLight position={[-4, 3, 2]} intensity={1} angle={0.6} penumbra={1} color="#ff9aa8" />
        <Environment preset="studio" environmentIntensity={0.4} />
        <Bottle color={color} />
        <ContactShadows position={[0, -1.1, 0]} opacity={0.5} scale={6} blur={2.6} far={3} />
      </Suspense>
    </Canvas>
  );
}
