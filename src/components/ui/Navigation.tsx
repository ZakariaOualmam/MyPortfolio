'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { universeStore, SceneId } from '@/store/universeStore';

const NAV_ITEMS: { id: SceneId; label: string; icon: string }[] = [
  { id: 'hero', label: 'Core', icon: '◉' },
  { id: 'about', label: 'Identity', icon: '◈' },
  { id: 'skills', label: 'Galaxy', icon: '◎' },
  { id: 'projects', label: 'Portals', icon: '⬡' },
  { id: 'experience', label: 'Timeline', icon: '◇' },
  { id: 'contact', label: 'Terminal', icon: '▶' },
];

export default function Navigation() {
  const [currentScene, setCurrentScene] = useState<SceneId>('hero');
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    return universeStore.subscribe(() => {
      setCurrentScene(universeStore.getState().currentScene);
    });
  }, []);

  const navigateTo = (id: SceneId) => {
    universeStore.getState().setScene(id);
  };

  return (
    <>
      {/* Left side nav dots */}
      <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
        {NAV_ITEMS.map((item, i) => (
          <motion.button
            key={item.id}
            onClick={() => navigateTo(item.id)}
            className="group relative flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 4 }}
          >
            {/* Dot */}
            <div
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                background: currentScene === item.id ? '#00d4ff' : 'rgba(255,255,255,0.2)',
                boxShadow: currentScene === item.id ? '0 0 10px #00d4ff' : 'none',
                transform: currentScene === item.id ? 'scale(1.5)' : 'scale(1)',
              }}
            />

            {/* Label (appears on hover) */}
            <motion.span
              className="absolute left-5 text-xs font-mono whitespace-nowrap px-2 py-0.5 rounded-md"
              style={{
                color: currentScene === item.id ? '#00d4ff' : 'rgba(255,255,255,0.5)',
                background: 'rgba(5,5,15,0.8)',
                border: '1px solid rgba(0,212,255,0.15)',
                pointerEvents: 'none',
              }}
              initial={{ opacity: 0, x: -5 }}
              whileHover={{ opacity: 1, x: 0 }}
            >
              {item.icon} {item.label}
            </motion.span>
          </motion.button>
        ))}
      </div>

      {/* Top right brand */}
      <motion.div
        className="fixed top-6 right-6 z-50 text-right"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <p className="text-xs font-mono tracking-widest text-[rgba(255,255,255,0.3)]">
          ZAKARIA OUALMAM
        </p>
        <p className="text-[10px] font-mono text-[rgba(0,212,255,0.4)] tracking-widest uppercase mt-0.5">
          Technical Team Lead
        </p>
      </motion.div>

      {/* Scene indicator - bottom center */}
      <motion.div
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div
          className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono"
          style={{
            background: 'rgba(5,5,15,0.7)',
            border: '1px solid rgba(0,212,255,0.15)',
            color: '#00d4ff',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] animate-pulse" />
          {NAV_ITEMS.find((n) => n.id === currentScene)?.icon}{' '}
          {NAV_ITEMS.find((n) => n.id === currentScene)?.label.toUpperCase()}
        </div>
      </motion.div>
    </>
  );
}
