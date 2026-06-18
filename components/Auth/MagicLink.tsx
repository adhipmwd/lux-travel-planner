import { useState } from 'react';
import { Mail } from 'lucide-react';

export default function MagicLinkForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  async function sendMagicLink(e?: React.FormEvent) {
    e?.preventDefault();
    setStatus('sending');
    // simulate send
    await new Promise((r) => setTimeout(r, 900));
    setStatus('sent');
  }

  return (
    <form onSubmit={sendMagicLink} className="flex flex-col gap-3">
      <label className="text-sm text-gray-300">Email address</label>
      <div className="flex items-center gap-2">
        <input
          type="email"
          className="flex-1 px-4 py-3 rounded-xl glass focus:outline-none"
          placeholder="you@luxmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="px-4 py-2 rounded-xl glass" disabled={!email || status === 'sending'}>
          <Mail className="w-4 h-4" />
        </button>
      </div>

      {status === 'sent' ? (
        <div className="text-sm text-green-400">Magic link sent — check your inbox.</div>
      ) : status === 'sending' ? (
        <div className="text-sm text-gray-400">Sending magic link…</div>
      ) : null}
    </form>
  );
}
