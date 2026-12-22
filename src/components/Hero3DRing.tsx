import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { PROJECTS } from '../data/portfolioData';

interface Hero3DRingProps {
  onSelectProject: (slug: string) => void;
}

interface ScreenPlaneProps {
  textureUrl: string;
  title: string;
  slug: string;
  index: number;
  total: number;
  onSelect: (slug: string) => void;
}

function ScreenPlane({
  textureUrl,
  slug,
  index,
  total,
  onSelect,
}: ScreenPlaneProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const texture = useLoader(THREE.TextureLoader, textureUrl);

  const { targetPos, targetRotY } = useMemo(() => {
    const angle = (index / total) * Math.PI * 2;
    const radius = 4.55;
    return {
      targetPos: new THREE.Vector3(Math.sin(angle) * radius, (index % 2 === 0 ? 0.35 : -0.35), Math.cos(angle) * radius),
      targetRotY: angle,
    };
  }, [index, total]);

  const progress = useRef(0);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    progress.current = Math.min(1, progress.current + delta * 1.15);
    const ease = 1 - Math.pow(1 - progress.current, 3);

    // Fly in from depth (z - 12) and settle into the curved ring
    meshRef.current.position.x = THREE.MathUtils.lerp(targetPos.x * 0.2, targetPos.x, ease);
    meshRef.current.position.y = THREE.MathUtils.lerp(targetPos.y + 1.5, targetPos.y, ease);
    meshRef.current.position.z = THREE.MathUtils.lerp(-10, targetPos.z, ease);
    meshRef.current.rotation.y = targetRotY;

    const targetScale = hovered ? 1.07 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), 0.14);
  });

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered]);

  return (
    <mesh
      ref={meshRef}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(slug);
      }}
    >
      <planeGeometry args={[2.55, 1.6]} />
      <meshBasicMaterial map={texture} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
}

function CurvedRingScene({ onSelectProject }: Hero3DRingProps) {
  const groupRef = useRef<THREE.Group>(null);
  const dragAngle = useRef(0);
  const isDragging = useRef(false);
  const lastX = useRef(0);
  const scrollAngle = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      scrollAngle.current = window.scrollY * 0.0022;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (!isDragging.current) {
      dragAngle.current += delta * 0.16;
    }

    const targetRotY = dragAngle.current + scrollAngle.current;
    const targetRotX = state.pointer.y * 0.14;
    const targetRotZ = -state.pointer.x * 0.06;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.08);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.08);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.08);
  });

  return (
    <group
      onPointerDown={(e) => {
        isDragging.current = true;
        lastX.current = e.clientX;
      }}
      onPointerMove={(e) => {
        if (!isDragging.current) return;
        const dx = e.clientX - lastX.current;
        lastX.current = e.clientX;
        dragAngle.current += dx * 0.007;
      }}
      onPointerUp={() => {
        isDragging.current = false;
      }}
      onPointerLeave={() => {
        isDragging.current = false;
      }}
    >
      {/* Invisible drag catcher plane */}
      <mesh position={[0, 0, -6]} visible={false}>
        <planeGeometry args={[40, 25]} />
        <meshBasicMaterial />
      </mesh>

      <group ref={groupRef} position={[0, -0.15, -1.4]} rotation={[0.16, 0.35, 0]}>
        {PROJECTS.map((project, idx) => (
          <ScreenPlane
            key={project.slug}
            textureUrl={project.desktopImage}
            title={project.shortTitle}
            slug={project.slug}
            index={idx}
            total={PROJECTS.length}
            onSelect={onSelectProject}
          />
        ))}
      </group>
    </group>
  );
}

export function Hero3DRing({ onSelectProject }: Hero3DRingProps) {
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
        camera={{ position: [0, 1.45, 8.6], fov: 48 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <CurvedRingScene onSelectProject={onSelectProject} />
        </Suspense>
      </Canvas>
    </div>
  );
}
