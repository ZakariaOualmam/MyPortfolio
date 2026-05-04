'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import { PerformanceMonitor, AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { Vector2 } from 'three';
import CameraController from './CameraController';
import HeroScene from './scenes/HeroScene';
import AboutScene from './scenes/AboutScene';
import SkillsScene from './scenes/SkillsScene';
import ProjectsScene from './scenes/ProjectsScene';
import ExperienceScene from './scenes/ExperienceScene';
import ContactScene from './scenes/ContactScene';
import ParticleField from './ParticleField';
import SceneUI from '@/components/ui/SceneUI';
import { universeStore } from '@/store/universeStore';

export default function Universe() {
  const [dpr, setDpr] = useState(1.5);
  const [performanceMode, setPerformanceMode] = useState(false);

  return (
    <>
      {/* Fixed canvas — sits behind all fixed UI overlays */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
        <Canvas
          dpr={dpr}
          camera={{ position: [0, 0, 8], fov: 60, near: 0.1, far: 1000 }}
          gl={{ antialias: true, alpha: false, powerPreference: 'high-performance', stencil: false }}
          style={{ width: '100%', height: '100%' }}
        >
          <PerformanceMonitor
            onDecline={() => {
              setDpr(1);
              setPerformanceMode(true);
              universeStore.getState().setPerformanceMode(true);
            }}
            onIncline={() => setDpr(1.5)}
          >
            <AdaptiveDpr pixelated />
            <AdaptiveEvents />

            <Suspense fallback={null}>
              {/* Global ambient */}
              <ambientLight intensity={0.1} color="#050510" />

              {/* Tight fog — hides the next scene while camera is on current one */}
              <fog attach="fog" args={['#050505', 5, 22]} />

              {/* Ambient particle field */}
              <ParticleField count={performanceMode ? 600 : 1500} />

              {/* Pure-geometry scenes (no Html inside) */}
              <HeroScene       position={[0, 0,    0]} />
              <AboutScene      position={[0, 0,  -25]} />
              <SkillsScene     position={[0, 0,  -50]} />
              <ProjectsScene   position={[0, 0,  -75]} />
              <ExperienceScene position={[0, 0, -100]} />
              <ContactScene    position={[0, 0, -125]} />

              {/* Camera path driven by window scroll */}
              <CameraController />

              {/* Post-processing */}
              {!performanceMode && (
                <EffectComposer multisampling={0}>
                  <Bloom
                    intensity={1.2}
                    luminanceThreshold={0.15}
                    luminanceSmoothing={0.9}
                    mipmapBlur
                  />
                  <DepthOfField
                    focusDistance={0}
                    focalLength={0.02}
                    bokehScale={2}
                    height={480}
                  />
                  <ChromaticAberration
                    offset={new Vector2(0.0005, 0.0005)}
                    radialModulation={false}
                    modulationOffset={0}
                  />
                  <Vignette eskil={false} offset={0.1} darkness={0.9} />
                </EffectComposer>
              )}
            </Suspense>
          </PerformanceMonitor>
        </Canvas>
      </div>

      {/* Single fixed HTML overlay — only one scene's UI at a time */}
      <SceneUI />
    </>
  );
}

