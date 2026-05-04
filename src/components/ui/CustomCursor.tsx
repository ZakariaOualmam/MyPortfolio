'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const trailRef = useRef<{ x: number; y: number; id: number }[]>([]);
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);
  const idRef = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };

      // Add trail particle
      idRef.current += 1;
      const newParticle = { x: e.clientX, y: e.clientY, id: idRef.current };
      trailRef.current = [...trailRef.current.slice(-12), newParticle];
      setTrail([...trailRef.current]);
    };

    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);

    const onEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.closest('button') ||
        target.closest('a')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.addEventListener('mouseover', onEnter);

    const animate = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${pos.current.x - 4}px, ${pos.current.y - 4}px)`;
      }
      if (ringRef.current) {
        ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.12;
        ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.12;
        ringRef.current.style.transform = `translate(${ringPos.current.x - 20}px, ${ringPos.current.y - 20}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseover', onEnter);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      {/* Trail particles */}
      {trail.map((p, i) => (
        <div
          key={p.id}
          className="pointer-events-none fixed rounded-full z-[9998]"
          style={{
            left: p.x - 2,
            top: p.y - 2,
            width: 4,
            height: 4,
            background: '#00d4ff',
            opacity: (i / trail.length) * 0.4,
            transform: 'none',
            transition: 'opacity 0.3s ease',
          }}
        />
      ))}

      {/* Main dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full transition-all duration-100"
        style={{
          width: 8,
          height: 8,
          background: isHovering ? '#a855f7' : '#00d4ff',
          boxShadow: `0 0 10px ${isHovering ? '#a855f7' : '#00d4ff'}`,
          transform: `scale(${isClicking ? 0.5 : 1})`,
        }}
      />

      {/* Outer ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border transition-all duration-200"
        style={{
          width: 40,
          height: 40,
          borderColor: isHovering ? 'rgba(168,85,247,0.6)' : 'rgba(0,212,255,0.4)',
          transform: `scale(${isHovering ? 1.5 : isClicking ? 0.8 : 1})`,
        }}
      />
    </>
  );
}
