'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TIMELINE } from '@/data/portfolio';

interface Props {
  position?: [number, number, number];
}

function TimelineNode({
  item,
  index,
}: {
  item: typeof TIMELINE[0];
  index: number;
}) {
  const sphereRef = useRef<THREE.Mesh>(null);
  const y = -index * 3.5;

  useFrame((state) => {
    if (!sphereRef.current) return;
    const t = state.clock.elapsedTime;
    sphereRef.current.rotation.y = t * 0.5 + index;
    const pulse = 1 + Math.sin(t * 2 + index * 1.5) * 0.08;
    sphereRef.current.scale.setScalar(pulse);
  });

  return (
    <group position={[0, y, 0]}>
      {/* Node sphere */}
      <mesh ref={sphereRef}>
        <octahedronGeometry args={[0.3, 0]} />
        <meshStandardMaterial
          color={item.color}
          emissive={item.color}
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.9}
        />
      </mesh>

      {/* Connector line to next node */}
      {index < TIMELINE.length - 1 && (
        <mesh position={[0, -1.75, 0]}>
          <cylinderGeometry args={[0.005, 0.005, 3.5, 8]} />
          <meshBasicMaterial color={item.color} transparent opacity={0.3} />
        </mesh>
      )}

      <pointLight color={item.color} intensity={1.5} distance={6} />
    </group>
  );
}

export default function ExperienceScene({ position = [0, 0, -100] }: Props) {
  return (
    <group position={position}>
      <pointLight position={[0, 5, 3]} color="#00d4ff" intensity={1.5} distance={20} />

      {/* Vertical timeline axis */}
      <mesh position={[0, -3.5, 0]}>
        <cylinderGeometry args={[0.003, 0.003, 12, 8]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.15} />
      </mesh>

      {TIMELINE.map((item, i) => (
        <TimelineNode key={item.id} item={item} index={i} />
      ))}
    </group>
  );
}
