'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { universeStore } from '@/store/universeStore';

export default function AudioController() {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const oscRef = useRef<OscillatorNode[]>([]);

  const startAmbient = () => {
    if (contextRef.current) return;

    const ctx = new AudioContext();
    contextRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 3);
    masterGain.connect(ctx.destination);
    gainRef.current = masterGain;

    // Ambient drone layers
    const frequencies = [55, 82.5, 110, 165];
    frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.setTargetAtTime(freq * (1 + Math.random() * 0.02), ctx.currentTime, 8);

      oscGain.gain.setValueAtTime(0.3 / (i + 1), ctx.currentTime);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);

      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
      oscRef.current.push(osc);
    });
  };

  const stopAmbient = () => {
    if (!contextRef.current) return;
    gainRef.current?.gain.linearRampToValueAtTime(0, contextRef.current.currentTime + 1);
    setTimeout(() => {
      oscRef.current.forEach((o) => {
        try { o.stop(); } catch {}
      });
      contextRef.current?.close();
      contextRef.current = null;
      oscRef.current = [];
    }, 1200);
  };

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    universeStore.getState().toggleAudio();
    if (next) startAmbient();
    else stopAmbient();
  };

  return (
    <motion.button
      onClick={toggle}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
      className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full flex items-center justify-center transition-all"
      style={{
        background: enabled ? 'rgba(0,212,255,0.15)' : 'rgba(255,255,255,0.04)',
        border: `1px solid ${enabled ? 'rgba(0,212,255,0.4)' : 'rgba(255,255,255,0.1)'}`,
        cursor: 'pointer',
      }}
      title={enabled ? 'Mute ambient' : 'Enable ambient audio'}
    >
      {enabled ? (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" strokeWidth="2">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <path d="M19.07 4.93a10 10 0 010 14.14M15.54 8.46a5 5 0 010 7.07" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2">
          <path d="M11 5L6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </motion.button>
  );
}
