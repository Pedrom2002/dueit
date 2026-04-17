import { useEffect, useRef } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { sentry as Sentry } from '@/src/utils/sentry';
import { auth, db } from '@/src/services/firebase';
import { useAuthStore } from '@/src/stores/authStore';
import * as coupleService from '@/src/services/coupleService';
import { clearKey } from '@/src/services/cryptoService';
import { clearQueue } from '@/src/utils/offlineMutationQueue';
import { mmkvPersister } from '@/src/utils/queryPersister';
import { logger } from '@/src/utils/logger';
import { trackEvent } from '@/src/utils/analytics';
import type { User } from '@/src/types';

const AUTH_TIMEOUT_MS = 10_000;

/**
 * Listens to Firebase Auth state changes and syncs with Zustand store.
 * Also loads couple and partner data when available.
 * Must be called once at root layout level.
 */
export function useAuthStateListener() {
  const { setUser, setCouple, setPartner, setLoading, reset } = useAuthStore();
  const lastCoupleIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    let authFired = false;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      authFired = true;

      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
          let userData: User;

          if (userDoc.exists()) {
            const data = userDoc.data();
            userData = {
              id: userDoc.id,
              email: data.email,
              displayName: data.displayName,
              avatarUrl: data.avatarUrl,
              coupleId: data.coupleId,
              fcmToken: data.fcmToken,
              timezone: data.timezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
              createdAt: data.createdAt?.toDate() ?? new Date(),
            };
          } else {
            // User doc doesn't exist yet — create it so Firestore rules and couple creation work
            userData = {
              id: firebaseUser.uid,
              email: firebaseUser.email ?? '',
              displayName: firebaseUser.displayName ?? '',
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
              createdAt: new Date(),
            };
            try {
              await setDoc(doc(db, 'users', firebaseUser.uid), {
                email: userData.email,
                displayName: userData.displayName,
                timezone: userData.timezone,
                createdAt: serverTimestamp(),
              });
            } catch (createErr) {
              logger.error('Failed to auto-create user doc', createErr, { uid: firebaseUser.uid });
            }
          }

          setUser(userData);
          lastCoupleIdRef.current = userData.coupleId ?? null;
          Sentry?.setUser({ id: userData.id, username: userData.displayName });

          // Load couple and partner data in parallel if user is paired
          if (userData.coupleId) {
            try {
              const [couple, partner] = await Promise.all([
                coupleService.loadCouple(userData.coupleId),
                coupleService.loadPartner(userData.coupleId, userData.id),
              ]);
              if (couple) {
                setCouple(couple);
                trackEvent('couple_paired');
              }
              if (partner) setPartner(partner);
            } catch (coupleErr) {
              // Couple load failure should NOT redirect a paired user to pairing.
              // User is already set with coupleId — AuthGate will route correctly.
              logger.error('Failed to load couple data', coupleErr, {
                coupleId: userData.coupleId,
              });
            }
          }
        } catch (err) {
          logger.error('Failed to load user profile from Firestore', err, {
            uid: firebaseUser.uid,
          });
          // Preserve known data from Firebase Auth so AuthGate doesn't misroute
          setUser({
            id: firebaseUser.uid,
            email: firebaseUser.email ?? '',
            displayName: firebaseUser.displayName ?? '',
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            createdAt: new Date(),
          });
        }
      } else {
        // Session ended: wipe derived crypto key + offline mutation queue +
        // cached React Query client. Covers both user-initiated logout and
        // server-side revocation.
        const lastCoupleId = lastCoupleIdRef.current;
        if (lastCoupleId) {
          try {
            clearKey(lastCoupleId);
          } catch (err) {
            logger.warn('clearKey on sign-out failed', { error: String(err) });
          }
        }
        try {
          clearQueue();
          mmkvPersister.removeClient();
        } catch (err) {
          logger.warn('offline caches clear on sign-out failed', { error: String(err) });
        }
        lastCoupleIdRef.current = null;
        reset();
        Sentry?.setUser(null);
      }
      setLoading(false);
    });

    // Safety timeout: if onAuthStateChanged never fires (e.g., no network on first launch),
    // stop the loading spinner after 10 seconds so the user isn't stuck forever.
    const timeout = setTimeout(() => {
      if (!authFired) {
        logger.warn('Auth state listener timed out — showing login screen');
        unsubscribe();
        setLoading(false);
      }
    }, AUTH_TIMEOUT_MS);

    return () => {
      clearTimeout(timeout);
      unsubscribe();
    };
  }, [setUser, setCouple, setPartner, setLoading, reset]);
}
