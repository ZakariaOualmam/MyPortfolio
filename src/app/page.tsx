'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import CustomCursor from '@/components/ui/CustomCursor';
import Navigation from '@/components/ui/Navigation';
import LoadingScreen from '@/components/ui/LoadingScreen';
import AudioController from '@/components/ui/AudioController';

const Universe = dynamic(() => import('@/components/three/Universe'), {
  ssr: false,
  loading: () => null,
});

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      <CustomCursor />

      {!entered ? (
        <LoadingScreen onEnter={() => setEntered(true)} />
      ) : (
        /* 600 vh spacer drives window scroll; Canvas + UI are position:fixed */
        <div className="bg-[#050505]" style={{ height: '600vh' }}>
          <Navigation />
          <AudioController />
          <Universe />
        </div>
      )}
    </>
  );
}
