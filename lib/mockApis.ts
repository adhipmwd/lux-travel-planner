/**
 * Light-weight mock services to emulate API behavior.
 * Replace these with real endpoints (geocoding, weather, currency, SSE) in production.
 */

export async function mockGeocode(query: string): Promise<{ lat: number; lon: number }> {
  // Basic city mapping for demo
  const map: Record<string, { lat: number; lon: number }> = {
    tokyo: { lat: 35.6895, lon: 139.6917 },
    paris: { lat: 48.8566, lon: 2.3522 },
    nyc: { lat: 40.7128, lon: -74.006 },
    london: { lat: 51.5074, lon: -0.1278 },
    sydney: { lat: -33.8688, lon: 151.2093 }
  };
  const key = query.toLowerCase().trim();
  await new Promise((r) => setTimeout(r, 420));
  return map[key] ?? { lat: 37.7749, lon: -122.4194 };
}

export function mockFomoFeed(cb: (m: string) => void) {
  let mounted = true;
  const messages = [
    '4,124 trips being configured right now.',
    'Someone just unlocked a hidden Tokyo food crawl.',
    'Paris: 2 VIP reservations freed up — claim now.',
    'Sydney sunrise itinerary loaded by 1 traveler'
  ];
  let i = 0;
  const id = setInterval(() => {
    if (!mounted) return;
    cb(messages[i % messages.length]);
    i++;
  }, 3500);
  return () => {
    mounted = false;
    clearInterval(id);
  };
}

export async function mockLoadDemo() {
  // Simulate demo population
  return new Promise((r) => setTimeout(r, 820));
}
