'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface Props {
  position?: [number, number, number];
}

export default function AboutScene({ position = [0, 0, -25] }: Props) {
  const gridRef = useRef<THREE.Mesh>(null);
  const neuralRef = useRef<THREE.LineSegments>(null);

  // Neural network lines
  const neuralGeo = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    const nodeCount = 40;
    for (let i = 0; i < nodeCount; i++) {
      nodes.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 12,
          (Math.random() - 0.5) * 8,
          (Math.random() - 0.5) * 4,
        ),
      );
    }
    const positions: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist < 3.5) {
          positions.push(nodes[i].x, nodes[i].y, nodes[i].z);
          positions.push(nodes[j].x, nodes[j].y, nodes[j].z);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (neuralRef.current) {
      neuralRef.current.rotation.y = Math.sin(t * 0.1) * 0.2;
      neuralRef.current.rotation.x = Math.cos(t * 0.08) * 0.1;
    }
  });

  return (
    <group position={position}>
      {/* Neural network background */}
      <lineSegments ref={neuralRef} position={[0, 0, -3]}>
        <primitive object={neuralGeo} attach="geometry" />
        <lineBasicMaterial color="#00d4ff" transparent opacity={0.12} />
      </lineSegments>

      {/* Grid plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -4, 0]}>
        <planeGeometry args={[30, 20, 30, 20]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.05} wireframe />
      </mesh>

      {/* Floating holographic panels */}
      <Float speed={1.2} floatIntensity={0.3} position={[-5, 0.5, 0]}>
        <HolographicPanel width={4} height={5} color="#a855f7" opacity={0.08} />
      </Float>
      <Float speed={0.8} floatIntensity={0.2} position={[5, -0.5, -1]}>
        <HolographicPanel width={3} height={4} color="#00d4ff" opacity={0.06} />
      </Float>

      {/* Point lights */}
      <pointLight position={[-3, 2, 2]} color="#a855f7" intensity={2} distance={12} />
      <pointLight position={[3, -1, 2]} color="#00d4ff" intensity={1.5} distance={10} />
    </group>
  );
}

function HolographicPanel({
  width, height, color, opacity,
}: { width: number; height: number; color: string; opacity: number }) {
  return (
    <mesh>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} side={THREE.DoubleSide} />
    </mesh>
  );
}
