import { useState } from 'react';
import { Search } from 'lucide-react';
import { mockGeocode } from '../lib/mockApis';
import { useStore } from '../store/useStore';

export default function TeleportSearch() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const teleport = useStore((s) => s.setTeleportTarget);

  async function onSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    if (!query) return;
    setLoading(true);
    try {
      const coords = await mockGeocode(query);
      teleport(coords);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex items-center gap-2">
      <div className="relative">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Teleport to city or airport (e.g. Tokyo)"
          className="px-4 py-3 rounded-xl bg-black/50 glass placeholder:text-gray-400 w-96 focus:outline-none neon-cyan"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-[#07172b]/60 to-[#07172b]/30 border border-white/6 rounded-xl hover:scale-[1.02] active:scale-[0.98]"
      >
        <Search className="w-4 h-4 neon-cyan" />
        <span className="text-sm text-gray-200">{loading ? 'Teleporting...' : 'Teleport'}</span>
      </button>
    </form>
  );
}
