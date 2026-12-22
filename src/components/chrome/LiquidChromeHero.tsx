import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
  PresentationControls,
  Sparkles,
} from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import * as THREE from 'three';

function ChromeRibbonAndGlass() {
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  const ribbonRef = useRef<THREE.Mesh>(null);

  const ribbonGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, -1.3, -1.2),
      new THREE.Vector3(-1.8, 0.9, 0.4),
      new THREE.Vector3(0.8, -0.4, 0.9),
      new THREE.Vector3(2.8, 1.1, -0.3),
      new THREE.Vector3(4.6, -0.8, -1.4),
    ]);
    return new THREE.TubeGeometry(curve, 140, 0.36, 28, false);
  }, []);

  const chromeMaterial = useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#D9DEE8'),
      metalness: 0.96,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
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
         float ripple = sin(position.x * 1.8 + uTime * 1.2) * cos(position.y * 1.6 - uTime * 0.9);
         transformed += normal * (ripple * 0.09);`
      );
    };
    return mat;
  }, [uniforms]);

  useEffect(() => {
    return () => {
      ribbonGeometry.dispose();
      chromeMaterial.dispose();
    };
  }, [ribbonGeometry, chromeMaterial]);

  useFrame((state, delta) => {
    uniforms.uTime.value += delta;
    if (ribbonRef.current) {
      ribbonRef.current.rotation.y = THREE.MathUtils.lerp(
        ribbonRef.current.rotation.y,
        state.pointer.x * 0.18,
        0.04
      );
      ribbonRef.current.rotation.x = THREE.MathUtils.lerp(
        ribbonRef.current.rotation.x,
        -state.pointer.y * 0.12,
        0.04
      );
    }
  });

  return (
    <PresentationControls
      global={false}
      cursor={false}
      snap
      speed={1.2}
      zoom={1}
      rotation={[0, 0, 0]}
      polar={[-0.35, 0.35]}
      azimuth={[-0.5, 0.5]}
    >
      <group position={[0.6, 0, 0]}>
        {/* Signature Liquid Chrome Ribbon */}
        <mesh ref={ribbonRef} geometry={ribbonGeometry} material={chromeMaterial} scale={[1, 0.42, 1.3]} />

        {/* Single Translucent Glass Form */}
        <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.5}>
          <mesh position={[1.45, 0.25, 0.85]}>
            <octahedronGeometry args={[0.85, 2]} />
            <MeshTransmissionMaterial
              color="#8FD3FF"
              transmission={0.92}
              thickness={0.65}
              ior={1.48}
              roughness={0.06}
              chromaticAberration={0.02}
              samples={6}
              resolution={256}
            />
          </mesh>
        </Float>

        <Sparkles count={36} scale={[9, 5, 4]} size={1.8} speed={0.25} color="#8FD3FF" opacity={0.45} />
      </group>
    </PresentationControls>
  );
}

export function LiquidChromeHero() {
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
    <div ref={wrapperRef} className="absolute inset-0">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView ? 'always' : 'demand'}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 4]} intensity={1.8} color="#F3F5FA" />
        <pointLight position={[-4, 2, 3]} intensity={1.4} color="#8FD3FF" />

        <Environment resolution={256}>
          <Lightformer
            form="rect"
            intensity={3}
            color="#8FD3FF"
            position={[-4, 2, 2]}
            scale={[5, 3, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={2.4}
            color="#D9DEE8"
            position={[4, -2, 2]}
            scale={[5, 3, 1]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.8}
            color="#FFB224"
            position={[0, 5, 0]}
            rotation={[Math.PI / 2, 0, 0]}
            scale={5}
          />
        </Environment>

        <Suspense fallback={null}>
          <ChromeRibbonAndGlass />
          <EffectComposer multisampling={0}>
            <Bloom intensity={0.35} luminanceThreshold={0.85} mipmapBlur />
            <ChromaticAberration offset={new THREE.Vector2(0.0005, 0.0005)} />
          </EffectComposer>
        </Suspense>
      </Canvas>
    </div>
  );
}
