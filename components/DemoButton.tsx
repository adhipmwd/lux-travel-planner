import { useState } from 'react';
import { useStore } from '../store/useStore';
import { Bolt } from 'lucide-react';

export default function DemoButton() {
  const [loading, setLoading] = useState(false);
  const loadDemo = useStore((s) => s.loadDemoPlan);

  async function onClick() {
    setLoading(true);
    await loadDemo();
    setLoading(false);
  }

  return (
    <button onClick={onClick} className="px-4 py-2 rounded-xl glass flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]">
      <Bolt className="w-4 h-4 neon-gold" />
      {loading ? 'Loading demo…' : 'One-Click Magic Demo'}
    </button>
  );
}
