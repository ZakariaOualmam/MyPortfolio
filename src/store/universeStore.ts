import { create } from 'zustand';

export type SceneId = 'hero' | 'about' | 'skills' | 'projects' | 'experience' | 'contact';

interface UniverseState {
  currentScene: SceneId;
  targetScene: SceneId;
  isTransitioning: boolean;
  hoveredSkill: string | null;
  activeProject: string | null;
  audioEnabled: boolean;
  performanceMode: boolean;
  cursorPosition: { x: number; y: number };
  setScene: (scene: SceneId) => void;
  setCurrentScene: (scene: SceneId) => void;
  setTransitioning: (v: boolean) => void;
  setHoveredSkill: (skill: string | null) => void;
  setActiveProject: (project: string | null) => void;
  toggleAudio: () => void;
  setPerformanceMode: (v: boolean) => void;
  setCursorPosition: (x: number, y: number) => void;
}

// We use a plain object store without zustand since we don't want to add another dep
// Simple event-based store
class Store {
  private state: UniverseState;
  private listeners: Set<() => void> = new Set();

  constructor() {
    this.state = {
      currentScene: 'hero',
      targetScene: 'hero',
      isTransitioning: false,
      hoveredSkill: null,
      activeProject: null,
      audioEnabled: false,
      performanceMode: false,
      cursorPosition: { x: 0, y: 0 },
      setScene: (scene) => this.update({ targetScene: scene }),
      setCurrentScene: (scene) => this.update({ currentScene: scene }),
      setTransitioning: (v) => this.update({ isTransitioning: v }),
      setHoveredSkill: (skill) => this.update({ hoveredSkill: skill }),
      setActiveProject: (project) => this.update({ activeProject: project }),
      toggleAudio: () => this.update({ audioEnabled: !this.state.audioEnabled }),
      setPerformanceMode: (v) => this.update({ performanceMode: v }),
      setCursorPosition: (x, y) => this.update({ cursorPosition: { x, y } }),
    };
  }

  private update(partial: Partial<UniverseState>) {
    this.state = { ...this.state, ...partial };
    this.listeners.forEach((fn) => fn());
  }

  getState() {
    return this.state;
  }

  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => { this.listeners.delete(fn); };
  }
}

export const universeStore = new Store();
export const getState = () => universeStore.getState();

// React hook
import { useEffect, useState as useStateReact } from 'react';

export function useUniverseStore<T>(selector: (state: UniverseState) => T): T {
  const [value, setValue] = useStateReact(() => selector(universeStore.getState()));

  useEffect(() => {
    return universeStore.subscribe(() => {
      const next = selector(universeStore.getState());
      setValue(next);
    });
  }, [selector]);

  return value;
}
