import { lazy, Suspense, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { PROJECTS } from '@/data/portfolioData';

const StageCanvas = lazy(() =>
  import('./StageCanvas').then((m) => ({ default: m.StageCanvas }))
);

const VISUAL_PROJECTS = PROJECTS.filter((p) => Boolean(p.desktopImage));

function ProjectPanel({
  project,
  angle,
  radius,
  onSelect,
}: {
  project: (typeof VISUAL_PROJECTS)[number];
  angle: number;
  radius: number;
  onSelect: (slug: string) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const texture = useTexture(project.desktopImage!);
  texture.colorSpace = THREE.SRGBColorSpace;

  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  return (
    <group
      position={[x, 0, z]}
      rotation={[0, angle, 0]}
      scale={hovered ? 1.07 : 1}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'auto';
        onSelect(project.slug);
      }}
    >
      {/* Thin backing slab */}
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[1.66, 1.06, 0.04]} />
        <meshStandardMaterial
          color={hovered ? '#A8641E' : '#1A1714'}
          roughness={0.45}
          metalness={0.25}
        />
      </mesh>
      {/* Screenshot face */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[1.56, 0.98]} />
        <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function RotatingRing({ onSelect }: { onSelect: (slug: string) => void }) {
  const ringRef = useRef<THREE.Group>(null);
  const radius = 1.95;

  useFrame((state, delta) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.y += delta * 0.28;
    ringRef.current.rotation.x = 0.14 + Math.sin(state.clock.elapsedTime * 0.6) * 0.04;
  });

  return (
    <group ref={ringRef} position={[0, 0, -0.25]}>
      {VISUAL_PROJECTS.map((project, idx) => {
        const angle = (idx / VISUAL_PROJECTS.length) * Math.PI * 2;
        return (
          <ProjectPanel
            key={project.slug}
            project={project}
            angle={angle}
            radius={radius}
            onSelect={onSelect}
          />
        );
      })}
    </group>
  );
}

function StaticFallback() {
  const flagship = VISUAL_PROJECTS[0];
  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      {flagship?.desktopImage && (
        <img
          src={flagship.desktopImage}
          alt={flagship.title}
          className="w-full max-w-sm rounded-xl border border-[var(--rule)] screenshot-shadow"
        />
      )}
    </div>
  );
}

export function RotatingProjects3D({ className = 'w-full h-72 sm:h-80 lg:h-96' }: { className?: string }) {
  const navigate = useNavigate();

  return (
    <Suspense fallback={<StaticFallback />}>
      <StageCanvas
        className={className}
        cameraPosition={[0, 0.45, 5.2]}
        fov={40}
        ariaLabel="Rotating 3D showcase of project screens"
        fallback={<StaticFallback />}
      >
        <RotatingRing onSelect={(slug) => navigate(`/work/${slug}`)} />
      </StageCanvas>
    </Suspense>
  );
}
