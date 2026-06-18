import { useState } from 'react';
import MagicLinkForm from '../../../components/Auth/MagicLink';
import PasswordStrengthMeter from '../../../components/Auth/PasswordStrengthMeter';
import { Github, Apple, Google } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [mode, setMode] = useState<'sign-in' | 'sign-up'>('sign-in');

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-5xl w-full rounded-3xl overflow-hidden grid grid-cols-2 shadow-2xl">
        {/* Left: looping 3D topographic map background */}
        <div className="bg-gradient-to-b from-[#051017] to-[#000000] p-8 relative">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-full glass rounded-2xl p-6">
            <div className="text-2xl neon-cyan font-semibold">Welcome back</div>
            <div className="text-sm text-gray-300 mt-2">Secure, biometric-ready sign-in for premium travelers.</div>
            <div className="mt-6">
              {/* Placeholder for looping background canvas */}
              <div className="h-64 rounded-xl bg-[radial-gradient(ellipse_at_center,_var(--obsidian),_transparent_40%)] border border-white/6" />
            </div>
          </motion.div>
        </div>

        {/* Right: form */}
        <div className="bg-black p-8">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-xl neon-gold font-semibold">{mode === 'sign-in' ? 'Sign in' : 'Create account'}</h3>
              <div className="text-sm text-gray-400">Fast, passwordless or biometric options.</div>
            </div>

            <div className="flex gap-2">
              <button className="p-2 rounded-md glass"><Google className="w-4 h-4" /></button>
              <button className="p-2 rounded-md glass"><Apple className="w-4 h-4" /></button>
              <button className="p-2 rounded-md glass"><Github className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="mt-6">
            <MagicLinkForm />
          </div>

          <div className="mt-6">
            <PasswordStrengthMeter />
          </div>

          <div className="mt-8 flex justify-between">
            <button className="px-4 py-2 rounded-lg glass" onClick={() => setMode(mode === 'sign-in' ? 'sign-up' : 'sign-in')}>
              {mode === 'sign-in' ? 'Create account' : 'Have account? Sign in'}
            </button>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-br from-[#00FFE0] to-[#FFD166] text-black">Continue</button>
          </div>
        </div>
      </div>
    </div>
  );
}
