import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

function LiquidChromeSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  const chromeMaterial = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D8DCE6'),
      metalness: 0.96,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      iridescence: 0.72,
      iridescenceIOR: 1.35,
      envMapIntensity: 1.85,
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = uniforms.uTime;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;`
      );
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float wave1 = sin(position.x * 2.2 + uTime * 1.1) * cos(position.y * 2.0 + uTime * 0.9);
         float wave2 = sin(position.z * 2.6 - uTime * 0.8) * 0.5;
         float disp = (wave1 + wave2) * 0.14;
         transformed += normal * disp;`
      );
    };

    return mat;
  }, [uniforms]);

  useEffect(() => {
    return () => {
      chromeMaterial.dispose();
    };
  }, [chromeMaterial]);

  useFrame((state, delta) => {
    uniforms.uTime.value += delta;

    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.35 + state.clock.elapsedTime * 0.12;
      const targetRotX = -state.pointer.y * 0.25;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.14;
      ringRef.current.rotation.x = 1.05 + state.pointer.y * 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[1.45, 0.05, 0]}>
      {/* Liquid Chrome Core */}
      <mesh material={chromeMaterial}>
        <icosahedronGeometry args={[1.42, 48]} />
      </mesh>

      {/* Translucent Frosted Glass Halo Ring */}
      <mesh ref={ringRef} rotation={[1.05, 0.3, 0]}>
        <torusGeometry args={[2.25, 0.075, 32, 128]} />
        <meshPhysicalMaterial
          color="#F4F3EF"
          transmission={0.88}
          opacity={1}
          transparent
          roughness={0.14}
          ior={1.45}
          thickness={0.45}
          envMapIntensity={1.6}
        />
      </mesh>
    </group>
  );
}

function SparseStudioParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 90;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.pointer.x * 0.04 + state.clock.elapsedTime * 0.015;
    pointsRef.current.rotation.x = -state.pointer.y * 0.03;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#989AA6" size={0.03} sizeAttenuation transparent opacity={0.45} />
    </points>
  );
}

export function CinematicHero3D() {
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
    <div ref={wrapperRef} className="absolute inset-0 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'demand'}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 5, 4]} intensity={1.8} color="#F4F3EF" />
        <pointLight position={[-4, -2, 3]} intensity={1.5} color="#F2643D" />

        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={3}
            color="#F2643D"
            position={[-4, 2, 2]}
            scale={[5, 3, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#6E8BFF"
            position={[4, -2, 2]}
            scale={[5, 3, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={2}
            color="#FFFFFF"
            position={[0, 5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={6}
          />
        </Environment>

        <Suspense fallback={null}>
          <LiquidChromeSculpture />
          <SparseStudioParticles />
        </Suspense>
      </Canvas>
    </div>
  );
}
