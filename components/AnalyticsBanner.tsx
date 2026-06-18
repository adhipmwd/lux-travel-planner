export function AnalyticsBanner() {
  return (
    <div className="fixed bottom-6 right-6 glass px-4 py-2 rounded-full z-50 flex items-center gap-3">
      <div className="w-2 h-2 rounded-full bg-gradient-to-br from-[#00FFE0] to-[#FFD166] animate-pulse" />
      <div className="text-sm text-gray-300">Demo mode — mock data. Link real APIs in /lib/mockApis.ts</div>
    </div>
  );
}
