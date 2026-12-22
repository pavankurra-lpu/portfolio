import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export type ChipMode = 'hero' | 'dig' | 'about' | 'contact' | 'lost';

interface ChipMascotProps {
  mode?: ChipMode;
  cheering?: boolean;
  onHop?: () => void;
}

export function ChipMascot({ mode = 'hero', cheering = false, onHop }: ChipMascotProps) {
  const groupRef = useRef<THREE.Group>(null);
  const headLampRef = useRef<THREE.Group>(null);
  const leftPupilRef = useRef<THREE.Mesh>(null);
  const rightPupilRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);

  const [hopVel, setHopVel] = useState(0);
  const hopY = useRef(0);
  const cheerTime = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  useEffect(() => {
    if (cheering) {
      cheerTime.current = 1.6;
      setHopVel(0.14);
    }
  }, [cheering]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const g = groupRef.current;
    if (!g) return;

    // Hop physics
    if (hopVel > 0 || hopY.current > 0) {
      hopY.current += hopVel;
      setHopVel((v) => v - delta * 0.45);
      if (hopY.current <= 0) {
        hopY.current = 0;
        setHopVel(0);
      }
    }

    // Cursor tracking for pupils
    const px = THREE.MathUtils.clamp(pointer.current.x * 0.08, -0.07, 0.07);
    const py = THREE.MathUtils.clamp(pointer.current.y * 0.07, -0.06, 0.06);
    if (leftPupilRef.current && rightPupilRef.current) {
      leftPupilRef.current.position.x = THREE.MathUtils.lerp(leftPupilRef.current.position.x, px, 0.16);
      leftPupilRef.current.position.y = THREE.MathUtils.lerp(leftPupilRef.current.position.y, py, 0.16);
      rightPupilRef.current.position.x = THREE.MathUtils.lerp(rightPupilRef.current.position.x, px, 0.16);
      rightPupilRef.current.position.y = THREE.MathUtils.lerp(rightPupilRef.current.position.y, py, 0.16);
    }

    // Mode-specific choreography
    if (mode === 'hero') {
      g.position.y = Math.sin(t * 2.1) * 0.1 + hopY.current;
      g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.current.x * 0.35, 0.08);
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -pointer.current.y * 0.18, 0.08);
    } else if (mode === 'dig') {
      g.position.y = Math.abs(Math.sin(t * 4.2)) * 0.08 + hopY.current;
      g.rotation.x = 0.18 + Math.sin(t * 4.2) * 0.12;
      g.rotation.y = -0.2 + Math.sin(t * 2.1) * 0.15;
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = Math.sin(t * 6) * 0.5;
        rightArmRef.current.rotation.x = -Math.sin(t * 6) * 0.5;
      }
    } else if (mode === 'about') {
      g.position.y = Math.sin(t * 1.8) * 0.06 + hopY.current;
      g.rotation.y = Math.sin(t * 0.9) * 0.2;
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.position.y = 0.45 + Math.sin(t * 1.8) * 0.04;
        rightArmRef.current.position.y = 0.45 + Math.sin(t * 1.8) * 0.04;
      }
    } else if (mode === 'contact') {
      if (cheerTime.current > 0) {
        cheerTime.current = Math.max(0, cheerTime.current - delta);
        g.rotation.y += delta * 7.5;
        g.position.y = Math.abs(Math.sin(t * 9)) * 0.28 + hopY.current;
      } else {
        g.position.y = Math.sin(t * 2) * 0.07 + hopY.current;
        g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, pointer.current.x * 0.25, 0.08);
      }
      if (rightArmRef.current) {
        rightArmRef.current.rotation.z = -0.6 + Math.sin(t * 6) * 0.45;
      }
    } else if (mode === 'lost') {
      g.position.y = Math.sin(t * 1.4) * 0.05;
      g.rotation.y = Math.sin(t * 1.3) * 0.65;
      g.rotation.z = Math.sin(t * 0.9) * 0.14;
      if (headLampRef.current) {
        headLampRef.current.rotation.y = Math.sin(t * 2.2) * 0.3;
      }
    }
  });

  const handleClick = () => {
    setHopVel(0.13);
    onHop?.();
  };

  return (
    <group ref={groupRef} onClick={handleClick} scale={1.15}>
      {/* Main pebble body (Sand) */}
      <mesh scale={[1.05, 0.92, 0.94]}>
        <sphereGeometry args={[0.92, 32, 24]} />
        <meshStandardMaterial color="#D8C3A0" roughness={0.78} metalness={0.04} />
      </mesh>

      {/* Layered rock stripe 1 (Clay) */}
      <mesh position={[0, -0.14, 0]} scale={[1.065, 0.24, 0.955]}>
        <cylinderGeometry args={[0.88, 0.89, 0.9, 32]} />
        <meshStandardMaterial color="#B9785A" roughness={0.82} />
      </mesh>

      {/* Layered rock stripe 2 (Slate) */}
      <mesh position={[0, -0.42, 0]} scale={[1.01, 0.2, 0.91]}>
        <cylinderGeometry args={[0.78, 0.68, 0.8, 32]} />
        <meshStandardMaterial color="#56636B" roughness={0.85} />
      </mesh>

      {/* Layered rock stripe 3 (Ochre accent) */}
      <mesh position={[0, 0.18, 0]} scale={[1.045, 0.13, 0.94]}>
        <cylinderGeometry args={[0.87, 0.89, 0.75, 32]} />
        <meshStandardMaterial color="#A8641E" roughness={0.72} />
      </mesh>

      {/* Left Eye */}
      <group position={[-0.31, 0.24, 0.78]}>
        <mesh>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial color="#FBF9F5" roughness={0.25} />
        </mesh>
        <mesh ref={leftPupilRef} position={[0, 0, 0.15]}>
          <sphereGeometry args={[0.095, 20, 20]} />
          <meshStandardMaterial color="#1A1714" roughness={0.2} />
        </mesh>
      </group>

      {/* Right Eye */}
      <group position={[0.31, 0.24, 0.78]}>
        <mesh>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial color="#FBF9F5" roughness={0.25} />
        </mesh>
        <mesh ref={rightPupilRef} position={[0, 0, 0.15]}>
          <sphereGeometry args={[0.095, 20, 20]} />
          <meshStandardMaterial color="#1A1714" roughness={0.2} />
        </mesh>
      </group>

      {/* Tiny Headlamp */}
      <group ref={headLampRef} position={[0, 0.72, 0.36]} rotation={[-0.25, 0, 0]}>
        {/* Strap */}
        <mesh position={[0, -0.08, -0.34]} rotation={[0.2, 0, 0]}>
          <torusGeometry args={[0.62, 0.045, 12, 32]} />
          <meshStandardMaterial color="#1A1714" roughness={0.8} />
        </mesh>
        {/* Brass housing */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.17, 0.19, 0.22, 20]} />
          <meshStandardMaterial color="#A8641E" roughness={0.35} metalness={0.4} />
        </mesh>
        {/* Glowing lens */}
        <mesh position={[0, 0, 0.12]}>
          <sphereGeometry args={[0.13, 16, 16]} />
          <meshStandardMaterial
            color="#FFE082"
            emissive="#FFB224"
            emissiveIntensity={1.6}
            roughness={0.15}
          />
        </mesh>
      </group>

      {/* Small Pebble Hands */}
      <mesh ref={leftArmRef} position={[-1.02, -0.1, 0.24]} scale={[0.9, 1.15, 0.9]}>
        <sphereGeometry args={[0.17, 16, 16]} />
        <meshStandardMaterial color="#B9785A" roughness={0.8} />
      </mesh>
      <mesh ref={rightArmRef} position={[1.02, -0.1, 0.24]} scale={[0.9, 1.15, 0.9]}>
        <sphereGeometry args={[0.17, 16, 16]} />
        <meshStandardMaterial color="#B9785A" roughness={0.8} />
      </mesh>
    </group>
  );
}
