import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';

interface ClientWork3DMahiProps {
  scrollProgress: number; // 0 to 1
}

function DevicesScene({ scrollProgress }: ClientWork3DMahiProps) {
  const rigRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const phoneRef = useRef<THREE.Group>(null);

  const [homeTex, collectionsTex, productTex, mobileTex] = useLoader(THREE.TextureLoader, [
    '/projects/mahi/hero-desktop.webp',
    '/projects/mahi/categories-desktop.webp',
    '/projects/mahi/product-desktop.webp',
    '/projects/mahi/hero-mobile.webp',
  ]);

  // Swap MAHI screen content from home -> collection -> product page based on scrollProgress
  const activeDesktopTex =
    scrollProgress < 0.34 ? homeTex : scrollProgress < 0.68 ? collectionsTex : productTex;

  useFrame((state) => {
    if (rigRef.current) {
      const targetY = -0.35 + scrollProgress * 0.7 + state.pointer.x * 0.12;
      const targetX = 0.08 + state.pointer.y * 0.06;
      rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetY, 0.08);
      rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetX, 0.08);
    }

    if (lidRef.current) {
      // Opens smoothly from closed/angled (-0.95 rad) to open (-0.22 rad) as user scrolls
      const openAngle = THREE.MathUtils.lerp(-0.92, -0.18, Math.min(1, scrollProgress * 1.45));
      lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, openAngle, 0.1);
    }

    if (phoneRef.current) {
      phoneRef.current.position.y = THREE.MathUtils.lerp(
        phoneRef.current.position.y,
        -0.35 + Math.sin(scrollProgress * Math.PI) * 0.18,
        0.1
      );
      phoneRef.current.rotation.y = THREE.MathUtils.lerp(
        phoneRef.current.rotation.y,
        -0.35 + scrollProgress * 0.3,
        0.08
      );
    }
  });

  return (
    <group ref={rigRef} position={[-0.35, -0.25, 0]}>
      {/* Simple Geometry Laptop */}
      <group position={[-0.45, -0.45, 0]}>
        {/* Laptop Base */}
        <mesh position={[0, 0, 0.9]}>
          <boxGeometry args={[3.4, 0.1, 2.2]} />
          <meshStandardMaterial color="#1B191E" metalness={0.55} roughness={0.35} />
        </mesh>

        {/* Keyboard recessed deck */}
        <mesh position={[0, 0.055, 0.78]}>
          <boxGeometry args={[2.9, 0.01, 1.15]} />
          <meshStandardMaterial color="#111014" roughness={0.6} />
        </mesh>

        {/* Hinged Lid + Screen */}
        <group ref={lidRef} position={[0, 0.05, -0.18]}>
          {/* Aluminum Lid */}
          <mesh position={[0, 1.05, 0]}>
            <boxGeometry args={[3.4, 2.1, 0.08]} />
            <meshStandardMaterial color="#1B191E" metalness={0.55} roughness={0.35} />
          </mesh>
          {/* Screen Display */}
          <mesh position={[0, 1.05, 0.045]}>
            <planeGeometry args={[3.2, 1.9]} />
            <meshBasicMaterial map={activeDesktopTex} toneMapped={false} />
          </mesh>
        </group>
      </group>

      {/* Simple Geometry Phone */}
      <group ref={phoneRef} position={[2.25, -0.35, 0.75]}>
        <mesh>
          <boxGeometry args={[0.92, 1.88, 0.08]} />
          <meshStandardMaterial color="#1B191E" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.045]}>
          <planeGeometry args={[0.84, 1.76]} />
          <meshBasicMaterial map={mobileTex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
}

export function ClientWork3DMahi({ scrollProgress }: ClientWork3DMahiProps) {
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
        camera={{ position: [0, 1.15, 6.4], fov: 42 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.35} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} color="#F5F3EE" />
        <directionalLight position={[-4, 3, -2]} intensity={0.6} color="#D4AF37" />
        <Suspense fallback={null}>
          <DevicesScene scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
