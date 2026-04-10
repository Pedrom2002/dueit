/**
 * Network state detection hook and store.
 * Monitors connectivity changes and syncs with TanStack Query's
 * onlineManager to automatically pause/resume mutations.
 *
 * `useNetworkStore` — Zustand store exposing `isConnected` boolean.
 * `useNetworkListener()` — Call once at root layout to start monitoring.
 */
import { useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { create } from 'zustand';
import { onlineManager } from '@tanstack/react-query';

interface NetworkState {
  isConnected: boolean;
  setConnected: (connected: boolean) => void;
}

export const useNetworkStore = create<NetworkState>((set) => ({
  isConnected: true,
  setConnected: (isConnected) => set({ isConnected }),
}));

export function useNetworkListener() {
  const setConnected = useNetworkStore((s) => s.setConnected);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      const connected = state.isConnected ?? true;
      setConnected(connected);
      onlineManager.setOnline(connected);
    });
    return unsubscribe;
  }, [setConnected]);
}
