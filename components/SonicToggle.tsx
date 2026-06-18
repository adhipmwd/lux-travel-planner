import { useState } from 'react';
import { Howl } from 'howler';
import { Music, VolumeX } from 'lucide-react';

export default function SonicToggle() {
  const [muted, setMuted] = useState(true);
  const [player, setPlayer] = useState<Howl | null>(null);

  function toggle() {
    if (!player) {
      const h = new Howl({
        src: ['/assets/ambient-loop.mp3'],
        loop: true,
        volume: 0.18
      });
      setPlayer(h);
      h.play();
      setMuted(false);
      return;
    }
    if (muted) player.play();
    else player.pause();
    setMuted(!muted);
  }

  return (
    <button onClick={toggle} className="p-2 rounded-full glass hover:scale-[1.04]">
      {muted ? <VolumeX className="w-4 h-4 neon-cyan" /> : <Music className="w-4 h-4 neon-gold" />}
    </button>
  );
}
