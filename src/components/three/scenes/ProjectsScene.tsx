'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { universeStore } from '@/store/universeStore';
import { PROJECTS } from '@/data/portfolio';

interface Props {
  position?: [number, number, number];
}

function Portal({
  project,
  index,
  isActive,
  onClick,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const x = (index % 2) * 6 - 3;
  const y = Math.floor(index / 2) * -4 + 1.5;

  useFrame((state) => {
    if (!meshRef.current || !ringRef.current) return;
    const t = state.clock.elapsedTime;
    ringRef.current.rotation.z = t * (isActive ? 2 : 0.5);
    ringRef.current.rotation.x = Math.sin(t * 0.3 + index) * 0.1;

    const targetScale = isActive ? 1.15 : 1;
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.08),
    );
  });

  return (
    <group position={[x, y, 0]}>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.4, 0.04, 16, 60]} />
        <meshStandardMaterial
          color={project.color}
          emissive={project.color}
          emissiveIntensity={isActive ? 2 : 0.6}
        />
      </mesh>

      <mesh ref={meshRef} onClick={onClick}>
        <circleGeometry args={[1.35, 64]} />
        <meshStandardMaterial
          color={project.accent}
          emissive={project.color}
          emissiveIntensity={isActive ? 0.4 : 0.08}
          transparent
          opacity={0.85}
        />
      </mesh>

      <mesh>
        <circleGeometry args={[1.35, 12]} />
        <meshBasicMaterial color={project.color} wireframe transparent opacity={0.15} />
      </mesh>

      <pointLight color={project.color} intensity={isActive ? 3 : 1} distance={5} />
    </group>
  );
}

export default function ProjectsScene({ position = [0, 0, -75] }: Props) {
  // Active project tracked globally so SceneUI can render the detail panel
  const activeProjectId = universeStore.getState().activeProject;

  return (
    <group position={position}>
      <pointLight position={[0, 5, 3]} color="#a855f7" intensity={1.5} distance={20} />

      {PROJECTS.map((project, i) => (
        <Portal
          key={project.id}
          project={project}
          index={i}
          isActive={activeProjectId === project.id}
          onClick={() =>
            universeStore
              .getState()
              .setActiveProject(activeProjectId === project.id ? null : project.id)
          }
        />
      ))}
    </group>
  );
}
