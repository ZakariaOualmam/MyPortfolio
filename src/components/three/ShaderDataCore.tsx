'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Inline shaders to avoid raw-loader dependency issues in Next.js
const vertexShader = `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vPosition = (modelMatrix * vec4(position, 1.0)).xyz;

    vec3 pos = position;
    float noise = sin(pos.x * 3.0 + uTime) * cos(pos.y * 2.0 + uTime * 0.7) * sin(pos.z * 4.0 + uTime * 1.3);
    pos += normal * noise * 0.08;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  uniform vec3 uColor;
  uniform vec3 uEmissive;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vPosition;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vPosition);
    float fresnel = pow(1.0 - clamp(dot(vNormal, viewDir), 0.0, 1.0), 3.0);

    vec3 col = mix(uColor, uEmissive, fresnel);

    float pulse = 0.5 + 0.5 * sin(uTime * 2.0 + length(vPosition) * 3.0);
    col += uEmissive * pulse * 0.25;

    vec2 grid = abs(fract(vUv * 10.0 - 0.5) - 0.5) / fwidth(vUv * 10.0);
    float gridLine = 1.0 - min(min(grid.x, grid.y), 1.0);
    col += uEmissive * gridLine * 0.12;

    gl_FragColor = vec4(col, 0.92 + fresnel * 0.08);
  }
`;

interface Props {
  color?: THREE.ColorRepresentation;
  emissive?: THREE.ColorRepresentation;
}

export default function ShaderDataCore({ color = '#00d4ff', emissive = '#0055aa' }: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const { mouse } = useThree();

  const uniforms = useRef({
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(color) },
    uEmissive: { value: new THREE.Color(emissive) },
  });

  useFrame((state) => {
    if (!matRef.current) return;
    matRef.current.uniforms.uTime.value = state.clock.elapsedTime;

    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.08;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, mouse.x * 0.4, 0.04);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, mouse.y * 0.3, 0.04);
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.2, 5]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms.current}
        transparent
        side={THREE.FrontSide}
      />
    </mesh>
  );
}
