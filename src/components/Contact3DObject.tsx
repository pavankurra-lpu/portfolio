import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function GlossySculpture() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.35;
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      state.pointer.y * 0.55 + 0.25,
      0.06
    );
    meshRef.current.rotation.z = THREE.MathUtils.lerp(
      meshRef.current.rotation.z,
      -state.pointer.x * 0.45,
      0.06
    );
  });

  return (
    <mesh ref={meshRef}>
      <torusKnotGeometry args={[1.15, 0.38, 128, 24]} />
      <meshPhysicalMaterial
        color="#FF6A3D"
        roughness={0.14}
        metalness={0.15}
        clearcoat={1}
        clearcoatRoughness={0.08}
      />
    </mesh>
  );
}

export function Contact3DObject() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (!wrapperRef.current) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(wrapperRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrapperRef} className="w-full h-full">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'demand'}
        camera={{ position: [0, 0, 4.8], fov: 42 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[5, 6, 5]} intensity={2.2} color="#F5F3EE" />
        <directionalLight position={[-4, -3, 3]} intensity={0.9} color="#0B0D17" />
        <Suspense fallback={null}>
          <GlossySculpture />
        </Suspense>
      </Canvas>
    </div>
  );
}
