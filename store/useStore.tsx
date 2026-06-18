import create from 'zustand';
import React from 'react';
import { mockLoadDemo } from '../lib/mockApis';

type TeleportCoords = { lat: number; lon: number } | null;

type AppState = {
  teleportTarget: TeleportCoords;
  setTeleportTarget: (c: TeleportCoords) => void;
  loadDemoPlan: () => Promise<void>;
};

export const useStore = create<AppState>((set) => ({
  teleportTarget: null,
  setTeleportTarget: (c) => set({ teleportTarget: c }),
  loadDemoPlan: async () => {
    await mockLoadDemo();
    // demo would fill itinerary, etc.
  }
}));

// Provider wrapper for potential SSR contexts (small utility)
export const Provider = ({ children }: { children: React.ReactNode }) => <>{children}</>;

export { useStore as default };
