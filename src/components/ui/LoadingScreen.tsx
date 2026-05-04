'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  onEnter: () => void;
}

export default function LoadingScreen({ onEnter }: Props) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'loading' | 'ready'>('loading');
  const [lines, setLines] = useState<string[]>([]);

  const BOOT_LINES = [
    'Initializing digital universe...',
    'Loading 3D engine...',
    'Mapping scene graph...',
    'Compiling shaders...',
    'Generating particle systems...',
    'Calibrating camera vectors...',
    'Establishing neural links...',
    'System ready.',
  ];

  useEffect(() => {
    let lineIndex = 0;
    const lineInterval = setInterval(() => {
      if (lineIndex < BOOT_LINES.length) {
        setLines((prev) => [...prev, BOOT_LINES[lineIndex]]);
        lineIndex++;
      } else {
        clearInterval(lineInterval);
      }
    }, 280);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => setPhase('ready'), 400);
          return 100;
        }
        return prev + Math.random() * 4 + 1;
      });
    }, 80);

    return () => {
      clearInterval(lineInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] scanline"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Grid background */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Center logo */}
        <motion.div
          className="relative mb-12 text-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Rotating rings */}
          <div className="relative w-28 h-28 mx-auto mb-6">
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: '1px solid rgba(0,212,255,0.4)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-3 rounded-full"
              style={{ border: '1px solid rgba(168,85,247,0.4)' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute inset-6 rounded-full"
              style={{ border: '1px solid rgba(6,255,212,0.3)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-6 h-6 rounded-full"
                style={{
                  background: 'radial-gradient(circle, #00d4ff, #003350)',
                  boxShadow: '0 0 20px #00d4ff',
                }}
              />
            </div>
          </div>

          <p className="text-xs font-mono tracking-[0.5em] text-[rgba(0,212,255,0.6)] uppercase mb-1">
            Digital Universe
          </p>
          <h1
            className="text-2xl font-display font-bold"
            style={{
              background: 'linear-gradient(135deg, #ffffff, #00d4ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            ZAKARIA OUALMAM
          </h1>
        </motion.div>

        {/* Terminal log */}
        <div
          className="w-80 mb-8 font-mono text-xs space-y-1 max-h-40 overflow-hidden"
          style={{ color: 'rgba(0,212,255,0.5)' }}
        >
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              style={{ color: i === lines.length - 1 ? '#06ffd4' : 'rgba(0,212,255,0.45)' }}
            >
              &gt; {line}
            </motion.p>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-80 mb-8">
          <div className="flex justify-between mb-1.5">
            <span className="text-[10px] font-mono text-[rgba(255,255,255,0.3)]">Loading</span>
            <span className="text-[10px] font-mono text-[#00d4ff]">{Math.round(Math.min(progress, 100))}%</span>
          </div>
          <div
            className="h-px rounded-full overflow-hidden"
            style={{ background: 'rgba(0,212,255,0.15)' }}
          >
            <motion.div
              className="h-full rounded-full"
              style={{
                background: 'linear-gradient(90deg, #00d4ff, #a855f7)',
                boxShadow: '0 0 8px #00d4ff',
              }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>

        {/* Enter button */}
        <AnimatePresence>
          {phase === 'ready' && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              onClick={onEnter}
              className="relative group px-8 py-3 rounded-xl font-mono text-sm tracking-widest uppercase"
              style={{
                background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.1))',
                border: '1px solid rgba(0,212,255,0.4)',
                color: '#00d4ff',
                cursor: 'pointer',
              }}
            >
              {/* Hover glow */}
              <span
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'rgba(0,212,255,0.08)' }}
              />
              <span className="relative">Enter Universe_</span>
              <span className="terminal-cursor ml-1 relative">█</span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
