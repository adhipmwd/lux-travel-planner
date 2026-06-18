import { useState } from 'react';
import { motion } from 'framer-motion';

export default function SuitcasePack() {
  const [value, setValue] = useState(0.3);

  return (
    <div className="glass p-4 rounded-2xl w-full">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-gray-300">Pack-O-Meter</div>
          <div className="text-xl neon-cyan font-medium">Backpacker → Luxury</div>
        </div>
        <div className="w-48">
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="mt-4 flex gap-4 items-center">
        <motion.div
          animate={{ scale: 0.9 + value * 0.6, rotate: value * 6 }}
          className="w-28 h-20 rounded-lg bg-gradient-to-br from-[#07172b]/70 to-[#041018]/50 border border-white/6 flex items-center justify-center"
        >
          <div className="text-xs text-gray-300">{value < 0.5 ? 'Backpacker' : 'Luxury'}</div>
        </motion.div>

        <div className="text-sm text-gray-400">Drag to morph luggage vibe — previews live 3D morphs and recommended packing lists.</div>
      </div>
    </div>
  );
}
