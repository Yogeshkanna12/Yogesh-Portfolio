import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface SculptureProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

function KineticCore({ reducedMotion, isMobile }: SculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const innerCoreRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const ringCRef = useRef<THREE.Mesh>(null);

  const nodePositions = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(1.55, 1);
    const pos = ico.attributes.position;
    const unique = new Map<string, [number, number, number]>();
    for (let i = 0; i < pos.count; i++) {
      const x = Number(pos.getX(i).toFixed(2));
      const y = Number(pos.getY(i).toFixed(2));
      const z = Number(pos.getZ(i).toFixed(2));
      unique.set(`${x},${y},${z}`, [x, y, z]);
    }
    ico.dispose();
    return Array.from(unique.values()).slice(0, 24);
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (reducedMotion) {
      groupRef.current.rotation.set(0.25, -0.45, 0.08);
      return;
    }

    const pointerX = state.pointer.x * (isMobile ? 0.12 : 0.28);
    const pointerY = state.pointer.y * (isMobile ? 0.1 : 0.22);

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      state.clock.elapsedTime * 0.14 + pointerX,
      delta * 2.4
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      0.18 - pointerY,
      delta * 2.4
    );

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.18;
      innerCoreRef.current.rotation.z += delta * 0.08;
    }
    if (ringARef.current) {
      ringARef.current.rotation.z += delta * 0.16;
    }
    if (ringBRef.current) {
      ringBRef.current.rotation.x -= delta * 0.12;
    }
    if (ringCRef.current) {
      ringCRef.current.rotation.y += delta * 0.1;
    }
  });

  const scale = isMobile ? 0.8 : 1;

  return (
    <Float
      speed={reducedMotion ? 0 : 1.1}
      rotationIntensity={reducedMotion ? 0 : 0.14}
      floatIntensity={reducedMotion ? 0 : 0.35}
    >
      <group ref={groupRef} scale={scale}>
        {/* Dark brushed obsidian faceted core */}
        <mesh ref={innerCoreRef}>
          <icosahedronGeometry args={[1.18, 1]} />
          <meshPhysicalMaterial
            color="#111622"
            metalness={0.88}
            roughness={0.22}
            clearcoat={0.75}
            clearcoatRoughness={0.18}
            flatShading
          />
        </mesh>

        {/* Precision silver computational wireframe lattice */}
        <mesh>
          <icosahedronGeometry args={[1.55, 1]} />
          <meshStandardMaterial
            color="#d4d8e0"
            metalness={0.9}
            roughness={0.25}
            wireframe
            transparent
            opacity={0.34}
          />
        </mesh>

        {/* Luminous electric-blue core center */}
        <mesh>
          <octahedronGeometry args={[0.42, 0]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#3b82f6"
            emissiveIntensity={1.6}
            metalness={0.3}
            roughness={0.2}
          />
        </mesh>

        {/* Machined orbital rings */}
        <mesh ref={ringARef} rotation={[Math.PI / 2.6, 0.28, 0]}>
          <torusGeometry args={[2.08, 0.016, 16, 120]} />
          <meshStandardMaterial color="#d4d8e0" metalness={0.95} roughness={0.18} />
        </mesh>

        <mesh ref={ringBRef} rotation={[-Math.PI / 3.1, -0.55, 0.2]}>
          <torusGeometry args={[2.38, 0.011, 16, 120]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#2563eb"
            emissiveIntensity={0.45}
            metalness={0.85}
            roughness={0.25}
          />
        </mesh>

        <mesh ref={ringCRef} rotation={[0.42, Math.PI / 2.2, 0]}>
          <torusGeometry args={[1.82, 0.01, 12, 96]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.9}
            roughness={0.28}
            transparent
            opacity={0.55}
          />
        </mesh>

        {/* Sparse computational vertex nodes */}
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <sphereGeometry args={[idx % 4 === 0 ? 0.036 : 0.022, 10, 10]} />
            <meshStandardMaterial
              color={idx % 4 === 0 ? '#60a5fa' : '#e2e8f0'}
              emissive={idx % 4 === 0 ? '#3b82f6' : '#000000'}
              emissiveIntensity={idx % 4 === 0 ? 1.4 : 0}
              metalness={0.6}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

export default function HeroSculpture3D({ reducedMotion, isMobile }: SculptureProps) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 1.75]}
        camera={{ position: [0, 0, isMobile ? 7.2 : 6.2], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} color="#dbeafe" />
        <directionalLight position={[5, 6, 5]} intensity={2.2} color="#f8fafc" />
        <directionalLight position={[-5, -3, 3]} intensity={1.5} color="#3b82f6" />
        <pointLight position={[0, 0, 2.5]} intensity={1.8} distance={7} color="#60a5fa" />

        <KineticCore reducedMotion={reducedMotion} isMobile={isMobile} />

        {!reducedMotion && (
          <Sparkles
            count={isMobile ? 16 : 32}
            scale={6.5}
            size={1.3}
            speed={0.22}
            opacity={0.35}
            color="#93c5fd"
          />
        )}
      </Canvas>
    </div>
  );
}
