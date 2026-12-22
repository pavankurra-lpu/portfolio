import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const THREADS_FRAG = `
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    float line = 0.0;
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      float y = 0.5 + 0.22 * sin(uv.x * (3.0 + fi * 0.6) + uTime * (0.3 + fi * 0.08) + fi);
      line += 0.003 / (abs(uv.y - y) + 0.006);
    }
    vec3 bg = vec3(0.02, 0.03, 0.05);
    vec3 ice = vec3(0.56, 0.83, 1.0) * 0.22;
    gl_FragColor = vec4(bg + ice * clamp(line, 0.0, 1.2), 1.0);
  }
`;

const THREADS_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

function ThreadsPlane() {
  const uniforms = useRef({ uTime: { value: 0 } });
  useFrame((_, delta) => {
    uniforms.current.uTime.value += delta;
  });
  return (
    <mesh scale={[14, 9, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={THREADS_VERT}
        fragmentShader={THREADS_FRAG}
        uniforms={uniforms.current}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function ThreadsBackdrop() {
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
    <div ref={ref} aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-65">
      {inView && (
        <Canvas
          dpr={[1, 1.25]}
          camera={{ position: [0, 0, 3], fov: 45 }}
          gl={{ antialias: false, powerPreference: 'low-power' }}
        >
          <ThreadsPlane />
        </Canvas>
      )}
    </div>
  );
}
