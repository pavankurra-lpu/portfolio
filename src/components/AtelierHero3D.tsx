import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';

const CAUSTIC_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const CAUSTIC_FRAGMENT = `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float wave = sin(p.x * 3.5 + uTime * 0.7) * cos(p.y * 2.8 - uTime * 0.55);
    float glow = smoothstep(-0.3, 0.9, wave);
    vec3 obsidian = vec3(0.06, 0.06, 0.08);
    vec3 copper = vec3(0.91, 0.32, 0.18);
    vec3 warmGold = vec3(0.95, 0.76, 0.52);
    vec3 col = mix(obsidian, copper, glow * 0.85);
    col = mix(col, warmGold, pow(glow, 3.0) * 0.45);
    gl_FragColor = vec4(col, 0.92);
  }
`;

const MONOLITHS = [
  { pos: [-1.15, -0.35, -0.75] as [number, number, number], size: [0.42, 2.9, 0.65] as [number, number, number], rotY: 0.25 },
  { pos: [-0.55, 0.15, -0.3] as [number, number, number], size: [0.36, 3.5, 0.55] as [number, number, number], rotY: 0.14 },
  { pos: [0.75, -0.1, -0.2] as [number, number, number], size: [0.38, 3.2, 0.58] as [number, number, number], rotY: -0.18 },
  { pos: [1.35, -0.45, -0.7] as [number, number, number], size: [0.44, 2.6, 0.68] as [number, number, number], rotY: -0.28 },
];

function ArchitecturalSculpture() {
  const rigRef = useRef<THREE.Group>(null);
  const prismRef = useRef<THREE.Mesh>(null);
  const scrollProgress = useRef(0);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useEffect(() => {
    const onScroll = () => {
      scrollProgress.current = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    uniforms.uTime.value += delta;
    const sp = scrollProgress.current;

    // Scroll-responsive camera dolly & subtle elevation
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 6.6 - sp * 1.4, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 0.15 + sp * 0.55, 0.05);

    if (rigRef.current) {
      const targetRotY = -0.22 + state.pointer.x * 0.24 + sp * 0.45;
      const targetRotX = state.pointer.y * 0.12 + sp * 0.1;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, 0.045);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, 0.045);
    }

    if (prismRef.current) {
      prismRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={rigRef} position={[1.55, -0.05, 0]}>
      {/* Brushed Titanium Architectural Monoliths */}
      {MONOLITHS.map((m, idx) => (
        <mesh key={idx} position={m.pos} rotation={[0, m.rotY, 0]}>
          <boxGeometry args={m.size} />
          <meshStandardMaterial
            color="#191A20"
            metalness={0.92}
            roughness={0.26}
            envMapIntensity={1.6}
          />
        </mesh>
      ))}

      {/* Central Translucent Smoked-Glass Prism */}
      <mesh ref={prismRef} position={[0.1, 0.1, 0.35]} rotation={[0.08, 0.4, 0.04]}>
        <cylinderGeometry args={[0.62, 0.62, 2.75, 6]} />
        <meshPhysicalMaterial
          color="#E2E4EC"
          opacity={0.24}
          transparent
          roughness={0.05}
          metalness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.04}
          reflectivity={1}
          envMapIntensity={2.0}
          depthWrite={false}
        />
      </mesh>

      {/* Custom GLSL Procedural Light-Caustic Core inside the Glass Prism */}
      <mesh position={[0.1, 0.1, 0.35]} rotation={[0, -0.2, 0]}>
        <planeGeometry args={[0.68, 2.25]} />
        <shaderMaterial
          vertexShader={CAUSTIC_VERTEX}
          fragmentShader={CAUSTIC_FRAGMENT}
          uniforms={uniforms}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export function AtelierHero3D() {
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
        camera={{ position: [0, 0.15, 6.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.28} />
        <directionalLight position={[5, 6, 4]} intensity={1.7} color="#F2EFE9" />
        <pointLight position={[-3, 1, 3]} intensity={1.8} color="#E8522E" />

        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={3.2}
            color="#E8522E"
            position={[-4, 1.5, 2.5]}
            scale={[4.5, 3, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#CBD5E1"
            position={[4, -1, 2.5]}
            scale={[5, 3, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.6}
            color="#FFFFFF"
            position={[0, 5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={[8, 2, 1]}
          />
        </Environment>

        <Suspense fallback={null}>
          <ArchitecturalSculpture />
        </Suspense>
      </Canvas>
    </div>
  );
}
