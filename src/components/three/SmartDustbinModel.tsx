import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function SmartDustbinModel() {
  const [hovered, setHovered] = useState(false);
  const lidRef = useRef<THREE.Group>(null);
  const fillRef = useRef<THREE.Mesh>(null);
  const fillProgress = useRef(0.35);

  useFrame((_, delta) => {
    const targetRot = hovered ? -0.95 : 0;
    if (lidRef.current) {
      lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, targetRot, 0.12);
    }

    const targetFill = hovered ? 0.85 : 0.35;
    fillProgress.current = THREE.MathUtils.lerp(fillProgress.current, targetFill, delta * 3);
    if (fillRef.current) {
      fillRef.current.scale.y = fillProgress.current;
      fillRef.current.position.y = -0.65 + fillProgress.current * 0.65;
    }
  });

  return (
    <group
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      rotation={[0.25, -0.45, 0]}
      scale={0.95}
    >
      {/* Outer bin shell */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.78, 0.66, 1.45, 32, 1, true]} />
        <meshStandardMaterial color="#56636B" roughness={0.55} side={THREE.DoubleSide} />
      </mesh>
      {/* Base */}
      <mesh position={[0, -0.72, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.66, 32]} />
        <meshStandardMaterial color="#1A1714" roughness={0.8} />
      </mesh>
      {/* Ultrasonic sensor bar */}
      <mesh position={[0, 0.56, 0.78]}>
        <boxGeometry args={[0.42, 0.16, 0.08]} />
        <meshStandardMaterial color="#A8641E" roughness={0.35} />
      </mesh>
      {/* Rising fill-level core */}
      <mesh ref={fillRef} position={[0, -0.3, 0]}>
        <cylinderGeometry args={[0.6, 0.56, 1.25, 24]} />
        <meshStandardMaterial color="#B9785A" roughness={0.75} transparent opacity={0.88} />
      </mesh>
      {/* Hinged lid */}
      <group ref={lidRef} position={[0, 0.74, -0.74]}>
        <mesh position={[0, 0.04, 0.74]}>
          <cylinderGeometry args={[0.82, 0.82, 0.1, 32]} />
          <meshStandardMaterial color="#D8C3A0" roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}
