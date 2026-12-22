import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function SnhopHighwayModel() {
  const car1Ref = useRef<THREE.Mesh>(null);
  const car2Ref = useRef<THREE.Mesh>(null);
  const gateRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (car1Ref.current) {
      const z1 = ((t * 1.35) % 4.4) - 2.2;
      car1Ref.current.position.z = z1;
    }
    if (car2Ref.current) {
      const z2 = 2.2 - ((t * 1.1) % 4.4);
      car2Ref.current.position.z = z2;
    }
    if (gateRef.current) {
      const near = car1Ref.current && Math.abs(car1Ref.current.position.z) < 0.7;
      const targetAngle = near ? 0.65 : 0;
      gateRef.current.rotation.z = THREE.MathUtils.lerp(gateRef.current.rotation.z, targetAngle, 0.14);
    }
  });

  return (
    <group rotation={[0.35, -0.5, 0]} scale={0.9}>
      {/* Highway Road */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[1.65, 0.1, 4.6]} />
        <meshStandardMaterial color="#1A1714" roughness={0.85} />
      </mesh>
      {/* Center dashed strip */}
      <mesh position={[0, -0.14, 0]}>
        <boxGeometry args={[0.06, 0.02, 4.2]} />
        <meshStandardMaterial color="#D8C3A0" roughness={0.6} />
      </mesh>
      {/* Toll Plaza Gantry */}
      <mesh position={[-0.82, 0.25, 0]}>
        <boxGeometry args={[0.14, 0.85, 0.35]} />
        <meshStandardMaterial color="#56636B" roughness={0.5} />
      </mesh>
      <mesh position={[0.82, 0.25, 0]}>
        <boxGeometry args={[0.14, 0.85, 0.35]} />
        <meshStandardMaterial color="#56636B" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.68, 0]}>
        <boxGeometry args={[1.95, 0.18, 0.42]} />
        <meshStandardMaterial color="#A8641E" roughness={0.45} />
      </mesh>
      {/* Toll boom gate */}
      <mesh ref={gateRef} position={[-0.35, 0.12, 0.2]}>
        <boxGeometry args={[0.68, 0.04, 0.04]} />
        <meshStandardMaterial color="#FFB224" emissive="#FFB224" emissiveIntensity={0.4} />
      </mesh>
      {/* Moving Vehicle 1 */}
      <mesh ref={car1Ref} position={[-0.38, -0.02, 0]}>
        <boxGeometry args={[0.28, 0.18, 0.52]} />
        <meshStandardMaterial color="#B9785A" roughness={0.4} />
      </mesh>
      {/* Moving Vehicle 2 */}
      <mesh ref={car2Ref} position={[0.38, -0.02, 0]}>
        <boxGeometry args={[0.28, 0.18, 0.52]} />
        <meshStandardMaterial color="#D8C3A0" roughness={0.4} />
      </mesh>
    </group>
  );
}
