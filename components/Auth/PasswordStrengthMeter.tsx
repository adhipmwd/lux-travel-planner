import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';

function scorePassword(pw: string) {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  return score;
}

export default function PasswordStrengthMeter() {
  const [pw, setPw] = useState('');
  const s = scorePassword(pw);
  const color = useMemo(() => (s <= 1 ? '#ff4d4f' : s === 2 ? '#ffd166' : '#00ffe0'), [s]);

  return (
    <div>
      <label className="text-sm text-gray-300">Password (for demo)</label>
      <input value={pw} onChange={(e) => setPw(e.target.value)} type="password" className="mt-2 px-4 py-3 rounded-xl glass w-full" />
      <div className="mt-3 h-4 bg-white/3 rounded-full overflow-hidden">
        <motion.div initial={{ width: 0 }} animate={{ width: `${(s / 4) * 100}%` }} style={{ background: color }} className="h-4" />
      </div>
      <div className="mt-2 text-xs text-gray-400">Password strength: {['Very weak', 'Weak', 'Fair', 'Strong', 'Excellent'][s]}</div>
    </div>
  );
}
