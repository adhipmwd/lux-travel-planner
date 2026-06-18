import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import TeleportSearch from '../components/TeleportSearch';
import FomoTicker from '../components/FomoTicker';
import SonicToggle from '../components/SonicToggle';
import DemoButton from '../components/DemoButton';
import CursorTrail from '../components/CursorTrail';
import SuitcasePack from '../components/SuitcasePack';
import { motion } from 'framer-motion';

/**
 * Lazy-load heavy 3D canvas (server-side safe)
 */
const GlobeCanvas = dynamic(() => import('../components/GlobeCanvas'), { ssr: false });

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-hidden relative">
      <div className="absolute inset-0 -z-10">
        <Suspense fallback={<div className="h-screen w-full" />}>
          <GlobeCanvas />
        </Suspense>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-24 relative z-20">
        <div className="flex items-start justify-between gap-6">
          <div className="w-2/3">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl font-semibold leading-tight neon-gold drop-shadow-lg"
            >
              Design your unforgettable travel story.
            </motion.h1>
            <p className="mt-4 text-lg text-gray-300 max-w-prose">
              Cinematic planning, 3D mapping and micro-personalized itineraries with luxe UX.
            </p>

            <div className="mt-8 flex gap-4">
              <TeleportSearch />
              <DemoButton />
            </div>

            <div className="mt-8">
              <SuitcasePack />
            </div>
          </div>

          <aside className="w-1/3">
            <div className="glass p-4 rounded-2xl">
              <FomoTicker />
              <div className="mt-4 flex justify-between items-center">
                <SonicToggle />
                <div className="text-sm text-gray-400">Ambient: Cinematic Travelscape</div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      <CursorTrail />
    </main>
  );
}
