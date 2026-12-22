import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const LAYERS = [
  { color: '#D8C3A0', height: 0.42, baseY: 0.92 },
  { color: '#B9785A', height: 0.36, baseY: 0.48 },
  { color: '#56636B', height: 0.44, baseY: 0.02 },
  { color: '#A8641E', height: 0.32, baseY: -0.44 },
  { color: '#D8C3A0', height: 0.4, baseY: -0.88 },
];

export function DrillCoreModel({ separation = 0 }: { separation?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.45;
    }
    meshRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const offset = (2 - idx) * separation * 0.38;
      mesh.position.y = THREE.MathUtils.lerp(mesh.position.y, LAYERS[idx].baseY + offset, 0.12);
    });
  });

  return (
    <group ref={groupRef} rotation={[0.25, 0, 0.14]} scale={0.95}>
      {LAYERS.map((layer, idx) => (
        <mesh
          key={`${layer.color}-${idx}`}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          position={[0, layer.baseY, 0]}
        >
          <cylinderGeometry args={[0.72, 0.72, layer.height, 36]} />
          <meshStandardMaterial color={layer.color} roughness={0.82} metalness={0.05} />
        </mesh>
      ))}
    </group>
  );
}
