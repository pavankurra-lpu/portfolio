import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SILK_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SILK_FRAGMENT = `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 uv = vUv;
    float wave = sin(uv.x * 4.5 + uTime * 0.45) * 0.25 + cos(uv.y * 3.5 - uTime * 0.35) * 0.25;
    float sheen = smoothstep(-0.35, 0.45, sin((uv.x + uv.y) * 5.0 + wave * 4.0 + uTime * 0.3));
    vec3 base = vec3(0.03, 0.04, 0.07);
    vec3 slate = vec3(0.08, 0.11, 0.18);
    vec3 ice = vec3(0.56, 0.83, 1.0) * 0.14;
    vec3 col = mix(base, slate, sheen) + ice * pow(sheen, 3.0);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function SilkPlane() {
  const uniforms = useRef({ uTime: { value: 0 } });
  useFrame((_, delta) => {
    uniforms.current.uTime.value += delta;
  });

  return (
    <mesh scale={[14, 9, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={SILK_VERTEX}
        fragmentShader={SILK_FRAGMENT}
        uniforms={uniforms.current}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function SilkBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-80">
      {inView && (
        <Canvas
          dpr={[1, 1.25]}
          camera={{ position: [0, 0, 3], fov: 45 }}
          gl={{ antialias: false, powerPreference: 'low-power' }}
        >
          <SilkPlane />
        </Canvas>
      )}
    </div>
  );
}
