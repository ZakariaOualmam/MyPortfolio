'use client';

import { useRef, useState, useCallback } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { universeStore } from '@/store/universeStore';
import { SKILLS } from '@/data/portfolio';

interface Props {
  position?: [number, number, number];
}

function SkillOrb({
  skill,
  index,
  total,
  isHovered,
  onHover,
  onLeave,
}: {
  skill: typeof SKILLS[0];
  index: number;
  total: number;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const angle = (index / total) * Math.PI * 2;
  const radius = 3.5;

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    const orbitAngle = angle + t * 0.2;
    meshRef.current.position.x = Math.cos(orbitAngle) * radius;
    meshRef.current.position.z = Math.sin(orbitAngle) * radius * 0.4;
    meshRef.current.position.y = Math.sin(t * 0.5 + index) * 0.3;
    meshRef.current.rotation.y = t * 0.8;

    const targetScale = isHovered ? 1.5 : 1;
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.08)
    );
  });

  return (
    <mesh
      ref={meshRef}
      onPointerEnter={onHover}
      onPointerLeave={onLeave}
    >
      <icosahedronGeometry args={[0.35, 2]} />
      <meshStandardMaterial
        color={skill.color}
        emissive={skill.color}
        emissiveIntensity={isHovered ? 1.2 : 0.4}
        roughness={0.2}
        metalness={0.8}
        wireframe={isHovered}
      />
    </mesh>
  );
}

export default function SkillsScene({ position = [0, 0, -50] }: Props) {
  const [hoveredSkill, setHoveredSkill] = useState<typeof SKILLS[0] | null>(null);

  const handleHover = useCallback((skill: typeof SKILLS[0]) => {
    setHoveredSkill(skill);
    universeStore.getState().setHoveredSkill(skill.id);
  }, []);

  const handleLeave = useCallback(() => {
    setHoveredSkill(null);
    universeStore.getState().setHoveredSkill(null);
  }, []);

  return (
    <group position={position}>
      {/* Central hub */}
      <Float speed={1} floatIntensity={0.3}>
        <mesh>
          <octahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#003350"
            emissiveIntensity={0.8}
            wireframe
          />
        </mesh>
      </Float>

      {/* Orbital ring */}
      <mesh rotation={[Math.PI / 6, 0, 0]}>
        <torusGeometry args={[3.5, 0.005, 8, 120]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.2} />
      </mesh>

      {/* Skill orbs */}
      {SKILLS.map((skill, i) => (
        <SkillOrb
          key={skill.id}
          skill={skill}
          index={i}
          total={SKILLS.length}
          isHovered={hoveredSkill?.id === skill.id}
          onHover={() => handleHover(skill)}
          onLeave={handleLeave}
        />
      ))}

      <pointLight color="#00d4ff" intensity={2} distance={12} />
      <pointLight position={[0, 3, 0]} color="#a855f7" intensity={1.5} distance={10} />
    </group>
  );
}
