import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

interface ClientDevicesModelProps {
  desktopTextureUrl: string;
  mobileTextureUrl: string;
  openProgress?: number; // 0 to 1
}

export function ClientDevicesModel({
  desktopTextureUrl,
  mobileTextureUrl,
  openProgress = 0.85,
}: ClientDevicesModelProps) {
  const laptopLidRef = useRef<THREE.Group>(null);
  const phoneRef = useRef<THREE.Group>(null);
  const groupRef = useRef<THREE.Group>(null);

  const [desktopTex, mobileTex] = useTexture([desktopTextureUrl, mobileTextureUrl]);
  desktopTex.colorSpace = THREE.SRGBColorSpace;
  mobileTex.colorSpace = THREE.SRGBColorSpace;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const lidAngle = THREE.MathUtils.lerp(-1.52, -0.22, THREE.MathUtils.clamp(openProgress, 0, 1));
    if (laptopLidRef.current) {
      laptopLidRef.current.rotation.x = THREE.MathUtils.lerp(
        laptopLidRef.current.rotation.x,
        lidAngle,
        0.1
      );
    }
    if (phoneRef.current) {
      phoneRef.current.position.y = -0.18 + Math.sin(t * 1.6) * 0.04;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = -0.28 + Math.sin(t * 0.7) * 0.08;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.35, 0]} scale={0.95}>
      {/* Laptop Base */}
      <mesh position={[-0.25, -0.45, 0.3]}>
        <boxGeometry args={[2.2, 0.08, 1.4]} />
        <meshStandardMaterial color="#56636B" roughness={0.45} metalness={0.35} />
      </mesh>

      {/* Laptop Hinged Screen */}
      <group ref={laptopLidRef} position={[-0.25, -0.41, -0.38]}>
        <mesh position={[0, 0.72, 0]}>
          <boxGeometry args={[2.2, 1.42, 0.06]} />
          <meshStandardMaterial color="#1A1714" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0.72, 0.035]}>
          <planeGeometry args={[2.04, 1.26]} />
          <meshBasicMaterial map={desktopTex} />
        </mesh>
      </group>

      {/* Phone */}
      <group ref={phoneRef} position={[1.28, -0.18, 0.45]} rotation={[0, -0.25, 0]}>
        <mesh>
          <boxGeometry args={[0.62, 1.24, 0.06]} />
          <meshStandardMaterial color="#1A1714" roughness={0.4} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0, 0.034]}>
          <planeGeometry args={[0.55, 1.14]} />
          <meshBasicMaterial map={mobileTex} />
        </mesh>
      </group>
    </group>
  );
}
