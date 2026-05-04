'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import ShaderDataCore from '../ShaderDataCore';

interface Props {
  position?: [number, number, number];
}

export default function HeroScene({ position = [0, 0, 0] }: Props) {
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const orbParticles = useMemo(() => {
    const count = 300;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 1.5 + Math.random() * 0.5;
      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current)  { ringRef.current.rotation.x  = t * 0.5; ringRef.current.rotation.z  = t * 0.3; }
    if (ring2Ref.current) { ring2Ref.current.rotation.x = -t * 0.3; ring2Ref.current.rotation.y = t * 0.4; }
    if (particlesRef.current) particlesRef.current.rotation.y = t * 0.15;
  });

  return (
    <group position={position}>
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.4}>
        <ShaderDataCore color="#00d4ff" emissive="#002244" />
      </Float>

      <mesh>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.04} side={THREE.BackSide} />
      </mesh>

      <mesh ref={ringRef}>
        <torusGeometry args={[2.2, 0.008, 16, 100]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[1.8, 0.006, 16, 80]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.4} />
      </mesh>

      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[orbParticles, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.025} color="#06ffd4" transparent opacity={0.7} sizeAttenuation />
      </points>

      <pointLight position={[0, 0, 2]} color="#00d4ff" intensity={3} distance={10} />
      <pointLight position={[2, 1, -1]} color="#a855f7" intensity={2} distance={8} />
    </group>
  );
}
