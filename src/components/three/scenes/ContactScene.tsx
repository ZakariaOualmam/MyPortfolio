'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface Props {
  position?: [number, number, number];
}

export default function ContactScene({ position = [0, 0, -125] }: Props) {
  const planeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!planeRef.current) return;
    planeRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
  });

  return (
    <group position={position}>
      {/* Background grid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, 0]}>
        <planeGeometry args={[40, 30, 30, 20]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.04} wireframe />
      </mesh>

      {/* Floating accent panel */}
      <Float speed={1} floatIntensity={0.3} position={[-8, 0, -3]}>
        <mesh ref={planeRef}>
          <planeGeometry args={[3, 6]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.04} side={THREE.DoubleSide} />
        </mesh>
      </Float>

      <pointLight position={[0, 3, 3]} color="#00d4ff" intensity={2} distance={15} />
      <pointLight position={[-4, -1, 2]} color="#a855f7" intensity={1.5} distance={10} />
    </group>
  );
}
