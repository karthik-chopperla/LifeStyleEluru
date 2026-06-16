import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  ContactShadows,
  MeshReflectorMaterial,
  Sparkles,
  Html,
} from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/* ---------- Salon Chair ---------- */
function SalonChair({ position = [0, 0, 0] as [number, number, number], delay = 0 }) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.3 + delay) * 0.15;
    group.current.position.y = Math.sin(t * 0.6 + delay) * 0.04;
  });
  return (
    <group ref={group} position={position}>
      {/* base */}
      <mesh position={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.55, 0.65, 0.1, 48]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* pole */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.9, 24]} />
        <meshStandardMaterial color="#c9a27a" metalness={1} roughness={0.15} />
      </mesh>
      {/* seat */}
      <mesh position={[0, 1.0, 0]} castShadow>
        <boxGeometry args={[0.9, 0.18, 0.9]} />
        <meshStandardMaterial color="#2a1d1a" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* cushion */}
      <mesh position={[0, 1.13, 0]} castShadow>
        <boxGeometry args={[0.82, 0.1, 0.82]} />
        <meshPhysicalMaterial color="#d4a48a" sheen={1} sheenColor="#f0c8a8" roughness={0.6} />
      </mesh>
      {/* back */}
      <mesh position={[0, 1.7, -0.4]} castShadow>
        <boxGeometry args={[0.9, 1.1, 0.18]} />
        <meshPhysicalMaterial color="#d4a48a" sheen={1} sheenColor="#f0c8a8" roughness={0.6} />
      </mesh>
      {/* head rest accent */}
      <mesh position={[0, 2.3, -0.32]} castShadow>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial color="#c9a27a" metalness={1} roughness={0.2} />
      </mesh>
    </group>
  );
}

/* ---------- Floor Mirror / Vanity ---------- */
function MirrorPanel({ position = [0, 0, 0] as [number, number, number] }) {
  return (
    <group position={position}>
      {/* frame */}
      <mesh position={[0, 1.7, -0.05]}>
        <boxGeometry args={[1.4, 2.6, 0.08]} />
        <meshStandardMaterial color="#c9a27a" metalness={1} roughness={0.18} />
      </mesh>
      {/* mirror surface */}
      <mesh position={[0, 1.7, 0]}>
        <planeGeometry args={[1.2, 2.4]} />
        <MeshReflectorMaterial
          blur={[200, 60]}
          resolution={512}
          mixBlur={1}
          mixStrength={6}
          roughness={0.6}
          depthScale={1.1}
          minDepthThreshold={0.4}
          color="#1a1216"
          metalness={0.7}
          mirror={0.9}
        />
      </mesh>
      {/* bulb lights */}
      {Array.from({ length: 8 }).map((_, i) => (
        <pointLight
          key={i}
          position={[-0.8 + (i % 4) * 0.55, i < 4 ? 3.1 : 0.4, 0.1]}
          intensity={0.35}
          distance={2.2}
          color="#ffd6b3"
        />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={`b-${i}`}
          position={[-0.8 + (i % 4) * 0.55, i < 4 ? 3.1 : 0.4, 0.06]}
        >
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial
            emissive="#ffd6b3"
            emissiveIntensity={2}
            color="#fff2dd"
          />
        </mesh>
      ))}
    </group>
  );
}

/* ---------- Floating Bottle (product) ---------- */
function Bottle({
  position,
  color = "#d4a48a",
  scale = 1,
}: {
  position: [number, number, number];
  color?: string;
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.4;
    ref.current.position.y = position[1] + Math.sin(t + position[0]) * 0.15;
  });
  return (
    <Float speed={1.2} floatIntensity={0.6} rotationIntensity={0.2}>
      <group ref={ref} position={position} scale={scale}>
        <mesh castShadow>
          <cylinderGeometry args={[0.18, 0.22, 0.7, 32]} />
          <meshPhysicalMaterial
            color={color}
            metalness={0.3}
            roughness={0.15}
            transmission={0.35}
            thickness={0.4}
            clearcoat={1}
            clearcoatRoughness={0.05}
          />
        </mesh>
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.1, 0.18, 24]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.04, 24]} />
          <meshStandardMaterial color="#c9a27a" metalness={1} roughness={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

/* ---------- Scissor / Tool floating ---------- */
function ToolOrb({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = t * 0.5;
    ref.current.rotation.y = t * 0.3;
  });
  return (
    <Float speed={2} floatIntensity={1.2} rotationIntensity={1}>
      <mesh ref={ref} position={position} castShadow>
        <torusKnotGeometry args={[0.22, 0.07, 120, 16]} />
        <meshPhysicalMaterial
          color="#c9a27a"
          metalness={1}
          roughness={0.1}
          clearcoat={1}
        />
      </mesh>
    </Float>
  );
}

/* ---------- Mouse-driven camera rig ---------- */
function CameraRig() {
  const { camera, mouse } = useThree();
  const target = useMemo(() => new THREE.Vector3(0, 1.2, 0), []);
  useFrame(() => {
    camera.position.x += (mouse.x * 1.5 - camera.position.x) * 0.04;
    camera.position.y += (1.4 + mouse.y * 0.6 - camera.position.y) * 0.04;
    camera.lookAt(target);
  });
  return null;
}

/* ---------- Intro animation ---------- */
function IntroFly() {
  const { camera } = useThree();
  const start = useRef(0);
  useEffect(() => {
    start.current = performance.now();
    camera.position.set(0, 4, 14);
  }, [camera]);
  useFrame(() => {
    const t = Math.min(1, (performance.now() - start.current) / 2200);
    const e = 1 - Math.pow(1 - t, 3);
    camera.position.z = 14 - e * 8.5;
    camera.position.y = 4 - e * 2.6;
  });
  return null;
}

/* ---------- Scene ---------- */
function Scene() {
  return (
    <>
      <color attach="background" args={["#0d0a0c"]} />
      <fog attach="fog" args={["#0d0a0c", 8, 22]} />

      <ambientLight intensity={0.25} />
      <spotLight
        position={[6, 8, 4]}
        angle={0.5}
        penumbra={0.8}
        intensity={1.6}
        color="#ffd6b3"
        castShadow
      />
      <spotLight
        position={[-6, 6, -2]}
        angle={0.6}
        penumbra={1}
        intensity={1.1}
        color="#ff9aa8"
      />
      <pointLight position={[0, 3, 3]} intensity={0.6} color="#ffe1c4" />

      <Environment preset="studio" environmentIntensity={0.5} />

      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={3}
          roughness={0.85}
          depthScale={1.2}
          minDepthThreshold={0.4}
          color="#15100f"
          metalness={0.5}
        />
      </mesh>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.5} scale={20} blur={2.5} far={6} />

      {/* Chairs + mirrors */}
      <group position={[0, 0, 0]}>
        <SalonChair position={[-2.4, 0, 0]} delay={0} />
        <SalonChair position={[0, 0, 0.3]} delay={1.3} />
        <SalonChair position={[2.4, 0, 0]} delay={2.6} />

        <MirrorPanel position={[-2.4, 0, -1.6]} />
        <MirrorPanel position={[0, 0, -1.3]} />
        <MirrorPanel position={[2.4, 0, -1.6]} />
      </group>

      {/* Floating products */}
      <Bottle position={[-3.6, 1.8, 1.5]} color="#d4a48a" />
      <Bottle position={[3.5, 2.2, 1.2]} color="#e6b8a8" scale={0.9} />
      <Bottle position={[-1.5, 2.6, 2.2]} color="#c98a78" scale={0.8} />
      <Bottle position={[1.8, 2.4, 2.4]} color="#a87a68" scale={0.85} />

      <ToolOrb position={[-3, 3.2, 0.5]} />
      <ToolOrb position={[3, 3.5, 0]} />
      <ToolOrb position={[0, 4, -1]} />

      <Sparkles count={80} scale={[10, 6, 6]} size={2} speed={0.3} color="#ffd6b3" />

      <CameraRig />
      <IntroFly />
    </>
  );
}

export default function SalonScene() {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.6, 6], fov: 45 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={<Html center><div className="text-primary text-sm tracking-widest">LOADING SCENE…</div></Html>}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
