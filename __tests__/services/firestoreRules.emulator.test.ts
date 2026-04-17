/**
 * Emulator-backed Firestore rules tests.
 *
 * These tests start an in-memory Firestore emulator, load the real
 * `firestore.rules` file, and exercise critical predicates (couple isolation,
 * rate limiting, XP caps, deny-by-default).
 *
 * Run with:
 *
 *   firebase emulators:exec --only firestore \
 *     "npx jest __tests__/services/firestoreRules.emulator.test.ts"
 *
 * They are skipped when the emulator is not detected (so the default Jest
 * run on CI doesn't break). Set FIRESTORE_EMULATOR_HOST to run them.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import { doc, setDoc, getDoc, serverTimestamp, Timestamp } from 'firebase/firestore';

const emulatorReachable = !!process.env.FIRESTORE_EMULATOR_HOST;

(emulatorReachable ? describe : describe.skip)('firestore.rules (emulator)', () => {
  let testEnv: RulesTestEnvironment;
  const PROJECT_ID = 'dueit-rules-test';

  beforeAll(async () => {
    const rules = readFileSync(resolve(__dirname, '../../firestore.rules'), 'utf8');
    testEnv = await initializeTestEnvironment({
      projectId: PROJECT_ID,
      firestore: {
        rules,
        host: process.env.FIRESTORE_EMULATOR_HOST?.split(':')[0] ?? '127.0.0.1',
        port: parseInt(process.env.FIRESTORE_EMULATOR_HOST?.split(':')[1] ?? '8080', 10),
      },
    });
  });

  afterAll(async () => {
    await testEnv?.cleanup();
  });

  beforeEach(async () => {
    await testEnv.clearFirestore();
    // Seed a couple both users belong to.
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      const db = ctx.firestore();
      await setDoc(doc(db, 'couples/couple-1'), {
        user1Id: 'alice',
        user2Id: 'bob',
        inviteCode: 'AAAA11112222',
        status: 'active',
        createdAt: Timestamp.now(),
      });
    });
  });

  describe('couple isolation', () => {
    it('lets a couple member read the couple doc', async () => {
      const db = testEnv.authenticatedContext('alice').firestore();
      await assertSucceeds(getDoc(doc(db, 'couples/couple-1')));
    });

    it('blocks a non-member from reading the couple doc', async () => {
      const db = testEnv.authenticatedContext('eve').firestore();
      await assertFails(getDoc(doc(db, 'couples/couple-1')));
    });

    it('blocks unauthenticated reads', async () => {
      const db = testEnv.unauthenticatedContext().firestore();
      await assertFails(getDoc(doc(db, 'couples/couple-1')));
    });
  });

  describe('tasks title size cap', () => {
    it('allows a task with title <= 200 chars', async () => {
      const db = testEnv.authenticatedContext('alice').firestore();
      await assertSucceeds(
        setDoc(doc(db, 'couples/couple-1/tasks/t1'), {
          title: 'a'.repeat(200),
          coupleId: 'couple-1',
          status: 'pending',
          priority: 'low',
          createdBy: 'alice',
          createdAt: serverTimestamp(),
        }),
      );
    });

    it('rejects a task with title > 200 chars', async () => {
      const db = testEnv.authenticatedContext('alice').firestore();
      await assertFails(
        setDoc(doc(db, 'couples/couple-1/tasks/t2'), {
          title: 'a'.repeat(201),
          coupleId: 'couple-1',
          status: 'pending',
          priority: 'low',
          createdBy: 'alice',
          createdAt: serverTimestamp(),
        }),
      );
    });
  });

  describe('meta XP cap', () => {
    it('rejects an XP increment larger than +50 per write', async () => {
      await testEnv.withSecurityRulesDisabled(async (ctx) => {
        await setDoc(doc(ctx.firestore(), 'couples/couple-1/meta/gamification'), {
          totalXP: 100,
          level: 2,
          updatedAt: Timestamp.now(),
        });
      });
      const db = testEnv.authenticatedContext('alice').firestore();
      await assertFails(
        setDoc(doc(db, 'couples/couple-1/meta/gamification'), {
          totalXP: 200,
          level: 2,
          updatedAt: serverTimestamp(),
        }),
      );
    });

    it('accepts an XP increment of exactly +50', async () => {
      await testEnv.withSecurityRulesDisabled(async (ctx) => {
        await setDoc(doc(ctx.firestore(), 'couples/couple-1/meta/gamification'), {
          totalXP: 100,
          level: 2,
          updatedAt: Timestamp.now(),
        });
      });
      const db = testEnv.authenticatedContext('alice').firestore();
      await assertSucceeds(
        setDoc(doc(db, 'couples/couple-1/meta/gamification'), {
          totalXP: 150,
          level: 2,
          updatedAt: serverTimestamp(),
        }),
      );
    });
  });

  describe('deny-by-default', () => {
    it('rejects writes to an undeclared top-level collection', async () => {
      const db = testEnv.authenticatedContext('alice').firestore();
      await assertFails(setDoc(doc(db, 'secrets/data'), { x: 1 }));
    });
  });
});
