'use client';

import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { universeStore } from '@/store/universeStore';

gsap.registerPlugin(ScrollTrigger);

// Scene camera waypoints — tighter Z spacing so fog hides adjacent scenes
const WAYPOINTS = [
  { position: [0, 0,  8],   target: [0, 0,  0],   scene: 'hero'       },
  { position: [0, 0, -17],  target: [0, 0, -25],  scene: 'about'      },
  { position: [0, 0, -42],  target: [0, 0, -50],  scene: 'skills'     },
  { position: [0, 0, -67],  target: [0, 0, -75],  scene: 'projects'   },
  { position: [0, 0, -92],  target: [0, 0, -100], scene: 'experience' },
  { position: [0, 0, -117], target: [0, 0, -125], scene: 'contact'    },
] as const;

export default function CameraController() {
  const { camera } = useThree();
  const targetRef = useRef(new THREE.Vector3(0, 0, 0));
  const posRef    = useRef(new THREE.Vector3(0, 0, 8));

  // ── Scroll → camera path ──────────────────────────────────────────────────
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5,
        onUpdate: (self) => {
          const p   = self.progress * (WAYPOINTS.length - 1);
          const idx = Math.min(Math.floor(p), WAYPOINTS.length - 2);
          const t   = p - idx;
          const from = WAYPOINTS[idx];
          const to   = WAYPOINTS[idx + 1];

          posRef.current.set(
            THREE.MathUtils.lerp(from.position[0], to.position[0], t),
            THREE.MathUtils.lerp(from.position[1], to.position[1], t),
            THREE.MathUtils.lerp(from.position[2], to.position[2], t),
          );
          targetRef.current.set(
            THREE.MathUtils.lerp(from.target[0], to.target[0], t),
            THREE.MathUtils.lerp(from.target[1], to.target[1], t),
            THREE.MathUtils.lerp(from.target[2], to.target[2], t),
          );

          // Update active scene in store
          const sceneIdx = Math.round(p);
          const newScene = WAYPOINTS[Math.min(sceneIdx, WAYPOINTS.length - 1)].scene;
          if (universeStore.getState().currentScene !== newScene) {
            universeStore.getState().setCurrentScene(newScene as any);
            if (typeof window !== 'undefined') {
              window.history.replaceState(null, '', `#${newScene}`);
            }
          }
        },
      },
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  // ── Navigation dot → programmatic scroll ─────────────────────────────────
  useEffect(() => {
    let lastTarget = universeStore.getState().targetScene;

    const unsubscribe = universeStore.subscribe(() => {
      const { targetScene } = universeStore.getState();
      if (targetScene === lastTarget) return;   // skip non-navigation updates
      lastTarget = targetScene;

      const idx = WAYPOINTS.findIndex((w) => w.scene === targetScene);
      if (idx === -1) return;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress  = idx / (WAYPOINTS.length - 1);
      window.scrollTo({ top: maxScroll * progress, behavior: 'smooth' });
    });

    return unsubscribe;
  }, []);

  // ── Render loop: lerp camera toward target ────────────────────────────────
  useFrame(() => {
    camera.position.lerp(posRef.current, 0.06);
    const lookTarget = camera.position.clone().add(
      targetRef.current.clone().sub(camera.position).normalize().multiplyScalar(10),
    );
    camera.lookAt(lookTarget);
  });

  return null;
}

