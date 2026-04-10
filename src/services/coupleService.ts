import {
  doc,
  getDoc,
  collection,
  serverTimestamp,
  runTransaction,
  writeBatch,
} from 'firebase/firestore';
import { db } from './firebase';
import { generateInviteCode } from '@/src/utils/inviteCode';
import { seedDefaultCategories } from './categoryService';
import {
  generateCoupleSalt,
  deriveKey,
  deriveKeyForVersion,
  createKeyVerifier,
  storeKey,
  KDF_VERSION_ARGON2,
  type KdfVersion,
} from './cryptoService';
import type { Couple, User } from '@/src/types';

/**
 * Creates a new couple, generates an invite code, seeds default categories, and links the user.
 * Uses writeBatch to atomically create couple + invite code + update user.
 * Category seeding is a separate batch (handled by seedDefaultCategories).
 */
export async function createCouple(
  userId: string,
  translate: (key: string) => string,
): Promise<{ coupleId: string; inviteCode: string }> {
  const inviteCode = generateInviteCode();
  const coupleRef = doc(collection(db, 'couples'));

  // Generate encryption salt and derive the couple encryption key
  const coupleSalt = generateCoupleSalt();
  const encryptionKey = await deriveKey(inviteCode, coupleSalt);
  const keyVerifier = createKeyVerifier(encryptionKey);

  // Batch: couple doc + invite code doc + user update (atomic)
  const batch = writeBatch(db);
  batch.set(coupleRef, {
    user1Id: userId,
    inviteCode,
    coupleSalt,
    keyVerifier,
    kdfVersion: KDF_VERSION_ARGON2,
    status: 'pending',
    createdAt: serverTimestamp(),
  });
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7); // 7-day expiration
  batch.set(doc(db, 'inviteCodes', inviteCode), {
    coupleId: coupleRef.id,
    createdBy: userId,
    createdAt: serverTimestamp(),
    expiresAt,
  });
  batch.set(doc(db, 'users', userId), { coupleId: coupleRef.id }, { merge: true });
  // Update rate limit bucket so Firestore rules can enforce the 60s cooldown
  batch.set(doc(db, 'rateLimits', userId, 'buckets', 'inviteCode'), {
    lastWrite: serverTimestamp(),
  });
  await batch.commit();

  // Cache the derived encryption key locally
  storeKey(coupleRef.id, encryptionKey);

  // Seed default categories (separate batch for clarity)
  await seedDefaultCategories(coupleRef.id, translate);

  return { coupleId: coupleRef.id, inviteCode };
}

/**
 * Joins an existing couple using an invite code.
 *
 * Uses a Firestore transaction to atomically:
 * 1. Validate the invite code exists and the couple is in 'pending' state
 * 2. Set user2Id on the couple and change status to 'active'
 * 3. Update the joining user's coupleId
 *
 * @throws {Error} 'INVALID_CODE' — invite code doesn't exist or couple not found
 * @throws {Error} 'ALREADY_PAIRED' — couple already has two members
 * @throws {Error} 'SELF_PAIR' — user trying to join their own couple
 * @returns The couple ID
 */
export async function joinCouple(userId: string, inviteCode: string): Promise<string> {
  const codeRef = doc(db, 'inviteCodes', inviteCode);

  const coupleId = await runTransaction(db, async (transaction) => {
    const codeDoc = await transaction.get(codeRef);
    if (!codeDoc.exists()) throw new Error('INVALID_CODE');

    const codeData = codeDoc.data();

    // Check expiration
    const expiresAt = codeData.expiresAt?.toDate?.() ?? codeData.expiresAt;
    if (expiresAt && new Date() > new Date(expiresAt)) {
      throw new Error('CODE_EXPIRED');
    }

    const id = codeData.coupleId;
    const coupleRef = doc(db, 'couples', id);
    const coupleDoc = await transaction.get(coupleRef);
    if (!coupleDoc.exists()) throw new Error('INVALID_CODE');

    const coupleData = coupleDoc.data();
    if (coupleData.status === 'active') throw new Error('ALREADY_PAIRED');
    if (coupleData.user1Id === userId) throw new Error('SELF_PAIR');

    // Atomically join the couple and update user
    transaction.update(coupleRef, { user2Id: userId, status: 'active' });
    transaction.update(doc(db, 'users', userId), { coupleId: id });

    return id;
  });

  // Derive and cache the encryption key from the invite code + couple salt
  const coupleDoc = await getDoc(doc(db, 'couples', coupleId));
  if (coupleDoc.exists()) {
    const data = coupleDoc.data();
    const coupleSalt = data.coupleSalt;
    if (coupleSalt) {
      const kdfVersion: KdfVersion = data.kdfVersion ?? 1;
      const encryptionKey = await deriveKeyForVersion(inviteCode, coupleSalt, kdfVersion);
      storeKey(coupleId, encryptionKey);
    }
  }

  return coupleId;
}

/** Loads couple data from Firestore. Returns null if not found. */
export async function loadCouple(coupleId: string): Promise<Couple | null> {
  const coupleDoc = await getDoc(doc(db, 'couples', coupleId));
  if (!coupleDoc.exists()) return null;
  const data = coupleDoc.data();
  return {
    id: coupleDoc.id,
    user1Id: data.user1Id,
    user2Id: data.user2Id,
    inviteCode: data.inviteCode,
    status: data.status,
    coupleSalt: data.coupleSalt,
    keyVerifier: data.keyVerifier,
    kdfVersion: data.kdfVersion ?? 1,
    createdAt: data.createdAt?.toDate() ?? new Date(),
  };
}

/** Loads the partner's user data by determining the other user in the couple. Returns null if not found. */
export async function loadPartner(coupleId: string, myUserId: string): Promise<User | null> {
  const coupleDoc = await getDoc(doc(db, 'couples', coupleId));
  if (!coupleDoc.exists()) return null;

  const data = coupleDoc.data();
  // Validate that the requesting user is actually a member of this couple
  if (data.user1Id !== myUserId && data.user2Id !== myUserId) {
    return null;
  }
  const partnerId = data.user1Id === myUserId ? data.user2Id : data.user1Id;
  if (!partnerId) return null;

  const partnerDoc = await getDoc(doc(db, 'users', partnerId));
  if (!partnerDoc.exists()) return null;

  const partnerData = partnerDoc.data();
  return {
    id: partnerDoc.id,
    email: partnerData.email,
    displayName: partnerData.displayName,
    avatarUrl: partnerData.avatarUrl,
    coupleId: partnerData.coupleId,
    timezone: partnerData.timezone ?? 'UTC',
    createdAt: partnerData.createdAt?.toDate() ?? new Date(),
  };
}
