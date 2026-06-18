import { useEffect, useState } from 'react';
import { mockFomoFeed } from '../lib/mockApis';
import { motion, AnimatePresence } from 'framer-motion';

export default function FomoTicker() {
  const [message, setMessage] = useState('4,124 trips being configured right now.');

  useEffect(() => {
    const unsub = mockFomoFeed((m) => setMessage(m));
    return () => unsub();
  }, []);

  return (
    <div className="flex items-center gap-3">
      <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#00FFE0] to-[#FFD166] animate-pulse" />
      <div className="text-sm text-gray-200">
        <AnimatePresence mode="wait">
          <motion.div key={message} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
            {message}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
