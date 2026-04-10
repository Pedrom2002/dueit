import { create } from 'zustand';
import type { User, Couple } from '@/src/types';

/**
 * Authentication store managing user session, couple pairing, and partner data.
 * Updated by useAuthStateListener when Firebase Auth state changes.
 */
interface AuthState {
  user: User | null;
  couple: Couple | null;
  partner: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
  setUser: (user: User | null) => void;
  setCouple: (couple: Couple | null) => void;
  setPartner: (partner: User | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  couple: null,
  partner: null,
  isLoading: true,
  isAuthenticated: false,
  error: null,
  setUser: (user) => set({ user, isAuthenticated: !!user, error: null }),
  setCouple: (couple) => set({ couple }),
  setPartner: (partner) => set({ partner }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  reset: () =>
    set({ user: null, couple: null, partner: null, isAuthenticated: false, error: null }),
}));

// Granular selectors to prevent unnecessary re-renders
export const selectUser = (state: AuthState) => state.user;
export const selectCouple = (state: AuthState) => state.couple;
export const selectPartner = (state: AuthState) => state.partner;
export const selectIsAuthenticated = (state: AuthState) => state.isAuthenticated;
export const selectIsLoading = (state: AuthState) => state.isLoading;
