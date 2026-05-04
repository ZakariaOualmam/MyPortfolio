'use client';

import { useEffect, useRef } from 'react';

interface Props {
  text: string;
  className?: string;
  speed?: number;
  onComplete?: () => void;
}

export default function Typewriter({ text, className = '', speed = 40, onComplete }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const indexRef = useRef(0);

  useEffect(() => {
    if (!ref.current) return;
    ref.current.textContent = '';
    indexRef.current = 0;

    const interval = setInterval(() => {
      if (!ref.current) return;
      if (indexRef.current < text.length) {
        ref.current.textContent += text[indexRef.current];
        indexRef.current++;
      } else {
        clearInterval(interval);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, onComplete]);

  return (
    <span ref={ref} className={className}>
      <span className="terminal-cursor text-[#00d4ff]">█</span>
    </span>
  );
}
