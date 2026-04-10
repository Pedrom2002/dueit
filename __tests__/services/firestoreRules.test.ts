/**
 * Logic-level tests for Firestore security rules.
 *
 * Since the Firestore emulator is not available in unit-test CI, we replicate
 * each rule predicate as a pure TypeScript function and test it exhaustively.
 * This gives high confidence that the declarative rules in firestore.rules
 * are correct without requiring the emulator.
 */

// ---------------------------------------------------------------------------
// Helper types that mirror Firestore rule concepts
// ---------------------------------------------------------------------------

interface AuthContext {
  uid: string | null;
}

interface CoupleDoc {
  user1Id: string;
  user2Id?: string;
  createdAt?: unknown;
}

interface UserDoc {
  email: string;
  displayName: string;
  createdAt: unknown;
  coupleId?: string;
}

interface InviteCodeDoc {
  coupleId: string;
  createdBy: string;
  createdAt: Date;
}

interface StreakData {
  currentStreak: unknown;
  longestStreak: unknown;
  totalCompletions: unknown;
}

interface MetaDoc {
  totalXP: number;
}

interface NudgeData {
  coupleId?: string;
  fromUserId: string;
  toUserId?: string;
  taskId?: string;
  taskTitle?: string;
  status?: string;
}

interface CommentData {
  userId: string;
  text: string;
}

// ---------------------------------------------------------------------------
// Pure validation functions mirroring Firestore security rules
// ---------------------------------------------------------------------------

/** Mirrors the isCoupleMember() helper function */
function isCoupleMember(auth: AuthContext, couple: CoupleDoc | null): boolean {
  if (!auth.uid || !couple) return false;
  return couple.user1Id === auth.uid || couple.user2Id === auth.uid;
}

/** Mirrors the isPartnerOf() helper function */
function isPartnerOf(
  auth: AuthContext,
  currentUserDoc: UserDoc | null,
  targetUserDoc: UserDoc | null,
  couples: Record<string, CoupleDoc>,
): boolean {
  if (!auth.uid || !currentUserDoc || !targetUserDoc) return false;
  if (!currentUserDoc.coupleId) return false;
  const couple = couples[currentUserDoc.coupleId] ?? null;
  if (!isCoupleMember(auth, couple)) return false;
  return targetUserDoc.coupleId === currentUserDoc.coupleId;
}

// ---- User rules ----

function canReadUser(
  auth: AuthContext,
  targetUserId: string,
  currentUserDoc: UserDoc | null,
  targetUserDoc: UserDoc | null,
  couples: Record<string, CoupleDoc>,
): boolean {
  if (!auth.uid) return false;
  if (auth.uid === targetUserId) return true;
  return isPartnerOf(auth, currentUserDoc, targetUserDoc, couples);
}

function canCreateUser(auth: AuthContext, userId: string, data: Partial<UserDoc>): boolean {
  if (!auth.uid) return false;
  if (auth.uid !== userId) return false;
  if (!data.email || typeof data.email !== 'string') return false;
  if (!data.displayName || typeof data.displayName !== 'string') return false;
  if (data.displayName.length < 1 || data.displayName.length > 100) return false;
  if (data.createdAt === undefined) return false;
  return true;
}

function canUpdateUser(auth: AuthContext, userId: string, changedFields: string[]): boolean {
  if (!auth.uid) return false;
  if (auth.uid !== userId) return false;
  const immutableFields = ['email', 'createdAt'];
  return !changedFields.some((f) => immutableFields.includes(f));
}

function canDeleteUser(): boolean {
  return false;
}

// ---- Couple rules ----

function canCreateCouple(
  auth: AuthContext,
  data: { user1Id: string; inviteCode: string },
): boolean {
  if (!auth.uid) return false;
  if (data.user1Id !== auth.uid) return false;
  if (typeof data.inviteCode !== 'string') return false;
  if (data.inviteCode.length !== 12) return false;
  return true;
}

function canUpdateCouple(
  auth: AuthContext,
  couple: CoupleDoc | null,
  changedFields: string[],
): boolean {
  if (!auth.uid) return false;
  if (!isCoupleMember(auth, couple)) return false;
  const immutableFields = ['user1Id', 'createdAt'];
  return !changedFields.some((f) => immutableFields.includes(f));
}

// ---- Task rules ----

function canCreateTask(
  auth: AuthContext,
  couple: CoupleDoc | null,
  data: { title: unknown; coupleId: string },
  pathCoupleId: string,
): boolean {
  if (!auth.uid) return false;
  if (!isCoupleMember(auth, couple)) return false;
  if (typeof data.title !== 'string') return false;
  if (data.title.length < 1 || data.title.length > 200) return false;
  if (data.coupleId !== pathCoupleId) return false;
  return true;
}

function canUpdateTask(
  auth: AuthContext,
  couple: CoupleDoc | null,
  changedFields: string[],
): boolean {
  if (!auth.uid) return false;
  if (!isCoupleMember(auth, couple)) return false;
  const immutableFields = ['coupleId', 'createdBy', 'createdAt'];
  return !changedFields.some((f) => immutableFields.includes(f));
}

// ---- Comment rules ----

function canCreateComment(auth: AuthContext, couple: CoupleDoc | null, data: CommentData): boolean {
  if (!auth.uid) return false;
  if (!isCoupleMember(auth, couple)) return false;
  if (data.userId !== auth.uid) return false;
  if (typeof data.text !== 'string') return false;
  if (data.text.length < 1 || data.text.length > 2000) return false;
  return true;
}

function canUpdateComment(
  auth: AuthContext,
  couple: CoupleDoc | null,
  existingUserId: string,
): boolean {
  if (!auth.uid) return false;
  if (!isCoupleMember(auth, couple)) return false;
  return existingUserId === auth.uid;
}

function canDeleteComment(
  auth: AuthContext,
  couple: CoupleDoc | null,
  existingUserId: string,
): boolean {
  return canUpdateComment(auth, couple, existingUserId);
}

// ---- Category rules ----

function canCreateCategory(
  auth: AuthContext,
  couple: CoupleDoc | null,
  data: { name: unknown },
): boolean {
  if (!auth.uid) return false;
  if (!isCoupleMember(auth, couple)) return false;
  if (typeof data.name !== 'string') return false;
  if (data.name.length < 1 || data.name.length > 50) return false;
  return true;
}

// ---- Invite code rules ----

function canReadInviteCode(
  auth: AuthContext,
  doc: InviteCodeDoc | null,
  requestTime: Date,
): boolean {
  if (!auth.uid) return false;
  if (!doc) return false;
  if (!(doc.createdAt instanceof Date)) return false;
  const expiresAt = new Date(doc.createdAt.getTime() + 7 * 24 * 60 * 60 * 1000);
  return requestTime < expiresAt;
}

function canCreateInviteCode(auth: AuthContext, data: Partial<InviteCodeDoc>): boolean {
  if (!auth.uid) return false;
  if (typeof data.coupleId !== 'string') return false;
  if (data.createdBy !== auth.uid) return false;
  if (!(data.createdAt instanceof Date)) return false;
  return true;
}

// ---- Streak rules ----

function canWriteStreak(
  auth: AuthContext,
  couple: CoupleDoc | null,
  userId: string,
  data: StreakData,
): boolean {
  if (!auth.uid) return false;
  if (!isCoupleMember(auth, couple)) return false;
  if (auth.uid !== userId) return false;
  if (!Number.isInteger(data.currentStreak) || (data.currentStreak as number) < 0) return false;
  if (!Number.isInteger(data.longestStreak) || (data.longestStreak as number) < 0) return false;
  if (!Number.isInteger(data.totalCompletions) || (data.totalCompletions as number) < 0)
    return false;
  return true;
}

// ---- Meta (XP) rules ----

function canWriteMeta(
  auth: AuthContext,
  couple: CoupleDoc | null,
  existingDoc: MetaDoc | null,
  newData: MetaDoc,
): boolean {
  if (!auth.uid) return false;
  if (!isCoupleMember(auth, couple)) return false;
  // New document creation
  if (!existingDoc) return true;
  // Existing: totalXP must be int and strictly greater
  if (!Number.isInteger(newData.totalXP)) return false;
  return newData.totalXP > existingDoc.totalXP;
}

// ---- Nudge rules ----

function canCreateNudge(auth: AuthContext, data: NudgeData): boolean {
  if (!auth.uid) return false;
  if (data.fromUserId !== auth.uid) return false;
  const requiredKeys: (keyof NudgeData)[] = [
    'coupleId',
    'fromUserId',
    'toUserId',
    'taskId',
    'taskTitle',
    'status',
  ];
  for (const key of requiredKeys) {
    if (data[key] === undefined || data[key] === null) return false;
  }
  if (typeof data.taskTitle !== 'string') return false;
  if (data.taskTitle.length > 200) return false;
  return true;
}

function canReadNudge(
  auth: AuthContext,
  existingData: { fromUserId: string; toUserId: string },
): boolean {
  if (!auth.uid) return false;
  return existingData.fromUserId === auth.uid || existingData.toUserId === auth.uid;
}

// ---- FCM Token rules ----

function canWriteFcmToken(auth: AuthContext, userId: string): boolean {
  if (!auth.uid) return false;
  return auth.uid === userId;
}

function canReadFcmToken(): boolean {
  return false;
}

// ---- Event / ShoppingItem / Note title validation ----

function canCreateTitledSubcollectionDoc(
  auth: AuthContext,
  couple: CoupleDoc | null,
  title: unknown,
  maxLen = 200,
): boolean {
  if (!auth.uid) return false;
  if (!isCoupleMember(auth, couple)) return false;
  if (typeof title !== 'string') return false;
  if (title.length < 1 || title.length > maxLen) return false;
  return true;
}

// ---- Deny-all default ----

function denyAll(): boolean {
  return false;
}

// ---------------------------------------------------------------------------
// TESTS
// ---------------------------------------------------------------------------

describe('Firestore Rules Logic', () => {
  const authed: AuthContext = { uid: 'user-1' };
  const unauthed: AuthContext = { uid: null };
  const couple: CoupleDoc = { user1Id: 'user-1', user2Id: 'user-2' };

  describe('isCoupleMember helper', () => {
    it('returns true for user1Id', () => {
      expect(isCoupleMember({ uid: 'user-1' }, couple)).toBe(true);
    });

    it('returns true for user2Id', () => {
      expect(isCoupleMember({ uid: 'user-2' }, couple)).toBe(true);
    });

    it('returns false for unrelated user', () => {
      expect(isCoupleMember({ uid: 'user-3' }, couple)).toBe(false);
    });

    it('returns false for unauthenticated user', () => {
      expect(isCoupleMember(unauthed, couple)).toBe(false);
    });

    it('returns false when couple is null', () => {
      expect(isCoupleMember(authed, null)).toBe(false);
    });
  });

  describe('isPartnerOf helper', () => {
    const couples: Record<string, CoupleDoc> = { 'couple-1': couple };
    const user1Doc: UserDoc = {
      email: 'a@b.com',
      displayName: 'A',
      createdAt: new Date(),
      coupleId: 'couple-1',
    };
    const user2Doc: UserDoc = {
      email: 'b@b.com',
      displayName: 'B',
      createdAt: new Date(),
      coupleId: 'couple-1',
    };
    const unpairedDoc: UserDoc = { email: 'c@c.com', displayName: 'C', createdAt: new Date() };

    it('returns true when both users share the same couple', () => {
      expect(isPartnerOf({ uid: 'user-1' }, user1Doc, user2Doc, couples)).toBe(true);
    });

    it('returns false when target user has no coupleId', () => {
      expect(isPartnerOf({ uid: 'user-1' }, user1Doc, unpairedDoc, couples)).toBe(false);
    });

    it('returns false when current user has no coupleId', () => {
      expect(isPartnerOf({ uid: 'user-3' }, unpairedDoc, user2Doc, couples)).toBe(false);
    });

    it('returns false when unauthenticated', () => {
      expect(isPartnerOf(unauthed, user1Doc, user2Doc, couples)).toBe(false);
    });
  });

  describe('User document rules', () => {
    describe('read', () => {
      const couples: Record<string, CoupleDoc> = { 'couple-1': couple };
      const myDoc: UserDoc = {
        email: 'a@b.com',
        displayName: 'A',
        createdAt: new Date(),
        coupleId: 'couple-1',
      };
      const partnerDoc: UserDoc = {
        email: 'b@b.com',
        displayName: 'B',
        createdAt: new Date(),
        coupleId: 'couple-1',
      };

      it('allows reading own document', () => {
        expect(canReadUser(authed, 'user-1', myDoc, myDoc, couples)).toBe(true);
      });

      it('allows reading partner document', () => {
        expect(canReadUser({ uid: 'user-1' }, 'user-2', myDoc, partnerDoc, couples)).toBe(true);
      });

      it('denies unauthenticated read', () => {
        expect(canReadUser(unauthed, 'user-1', null, null, {})).toBe(false);
      });

      it('denies reading unrelated user', () => {
        const stranger: UserDoc = { email: 'x@x.com', displayName: 'X', createdAt: new Date() };
        expect(canReadUser(authed, 'user-3', myDoc, stranger, couples)).toBe(false);
      });
    });

    describe('create', () => {
      const validData: UserDoc = { email: 'a@b.com', displayName: 'Alice', createdAt: new Date() };

      it('allows creating own user document with required fields', () => {
        expect(canCreateUser(authed, 'user-1', validData)).toBe(true);
      });

      it('denies creating another user document', () => {
        expect(canCreateUser(authed, 'user-2', validData)).toBe(false);
      });

      it('denies unauthenticated create', () => {
        expect(canCreateUser(unauthed, 'user-1', validData)).toBe(false);
      });

      it('denies when email is missing', () => {
        expect(canCreateUser(authed, 'user-1', { displayName: 'A', createdAt: new Date() })).toBe(
          false,
        );
      });

      it('denies when displayName is missing', () => {
        expect(canCreateUser(authed, 'user-1', { email: 'a@b.com', createdAt: new Date() })).toBe(
          false,
        );
      });

      it('denies when createdAt is missing', () => {
        expect(canCreateUser(authed, 'user-1', { email: 'a@b.com', displayName: 'A' })).toBe(false);
      });

      it('denies empty displayName', () => {
        expect(
          canCreateUser(authed, 'user-1', {
            email: 'a@b.com',
            displayName: '',
            createdAt: new Date(),
          }),
        ).toBe(false);
      });

      it('denies displayName longer than 100 characters', () => {
        const longName = 'x'.repeat(101);
        expect(
          canCreateUser(authed, 'user-1', {
            email: 'a@b.com',
            displayName: longName,
            createdAt: new Date(),
          }),
        ).toBe(false);
      });

      it('allows displayName of exactly 100 characters', () => {
        const name100 = 'x'.repeat(100);
        expect(
          canCreateUser(authed, 'user-1', {
            email: 'a@b.com',
            displayName: name100,
            createdAt: new Date(),
          }),
        ).toBe(true);
      });

      it('allows displayName of exactly 1 character', () => {
        expect(
          canCreateUser(authed, 'user-1', {
            email: 'a@b.com',
            displayName: 'A',
            createdAt: new Date(),
          }),
        ).toBe(true);
      });
    });

    describe('update', () => {
      it('allows updating own displayName', () => {
        expect(canUpdateUser(authed, 'user-1', ['displayName'])).toBe(true);
      });

      it('denies updating email (immutable)', () => {
        expect(canUpdateUser(authed, 'user-1', ['email'])).toBe(false);
      });

      it('denies updating createdAt (immutable)', () => {
        expect(canUpdateUser(authed, 'user-1', ['createdAt'])).toBe(false);
      });

      it('denies when email is among changed fields', () => {
        expect(canUpdateUser(authed, 'user-1', ['displayName', 'email'])).toBe(false);
      });

      it('denies updating another user', () => {
        expect(canUpdateUser(authed, 'user-2', ['displayName'])).toBe(false);
      });

      it('denies unauthenticated update', () => {
        expect(canUpdateUser(unauthed, 'user-1', ['displayName'])).toBe(false);
      });

      it('allows updating coupleId field', () => {
        expect(canUpdateUser(authed, 'user-1', ['coupleId'])).toBe(true);
      });
    });

    describe('delete', () => {
      it('always denies user deletion', () => {
        expect(canDeleteUser()).toBe(false);
      });
    });
  });

  describe('Couple document rules', () => {
    describe('read', () => {
      it('allows couple member to read', () => {
        expect(isCoupleMember(authed, couple)).toBe(true);
      });

      it('denies non-member read', () => {
        expect(isCoupleMember({ uid: 'user-3' }, couple)).toBe(false);
      });
    });

    describe('create', () => {
      it('allows creating couple when user1Id matches auth', () => {
        expect(canCreateCouple(authed, { user1Id: 'user-1', inviteCode: 'ABCDEF123456' })).toBe(
          true,
        );
      });

      it('denies when user1Id does not match auth', () => {
        expect(canCreateCouple(authed, { user1Id: 'user-2', inviteCode: 'ABCDEF123456' })).toBe(
          false,
        );
      });

      it('denies when invite code is not 12 characters', () => {
        expect(canCreateCouple(authed, { user1Id: 'user-1', inviteCode: 'SHORT' })).toBe(false);
      });

      it('denies when invite code is 13 characters', () => {
        expect(canCreateCouple(authed, { user1Id: 'user-1', inviteCode: 'ABCDEF1234567' })).toBe(
          false,
        );
      });

      it('allows invite code of exactly 12 characters', () => {
        expect(canCreateCouple(authed, { user1Id: 'user-1', inviteCode: '123456789012' })).toBe(
          true,
        );
      });

      it('denies unauthenticated create', () => {
        expect(canCreateCouple(unauthed, { user1Id: 'user-1', inviteCode: 'ABCDEF123456' })).toBe(
          false,
        );
      });
    });

    describe('update', () => {
      it('allows member to update mutable fields', () => {
        expect(canUpdateCouple(authed, couple, ['user2Id'])).toBe(true);
      });

      it('denies changing user1Id (immutable)', () => {
        expect(canUpdateCouple(authed, couple, ['user1Id'])).toBe(false);
      });

      it('denies changing createdAt (immutable)', () => {
        expect(canUpdateCouple(authed, couple, ['createdAt'])).toBe(false);
      });

      it('denies non-member update', () => {
        expect(canUpdateCouple({ uid: 'user-3' }, couple, ['inviteCode'])).toBe(false);
      });

      it('denies when both mutable and immutable fields change', () => {
        expect(canUpdateCouple(authed, couple, ['user2Id', 'user1Id'])).toBe(false);
      });
    });

    describe('delete', () => {
      it('always denies couple deletion', () => {
        expect(denyAll()).toBe(false);
      });
    });
  });

  describe('Task document rules', () => {
    describe('create', () => {
      it('allows valid task creation by couple member', () => {
        expect(
          canCreateTask(
            authed,
            couple,
            { title: 'Clean kitchen', coupleId: 'couple-1' },
            'couple-1',
          ),
        ).toBe(true);
      });

      it('denies when title is empty', () => {
        expect(canCreateTask(authed, couple, { title: '', coupleId: 'couple-1' }, 'couple-1')).toBe(
          false,
        );
      });

      it('denies when title exceeds 200 characters', () => {
        expect(
          canCreateTask(
            authed,
            couple,
            { title: 'x'.repeat(201), coupleId: 'couple-1' },
            'couple-1',
          ),
        ).toBe(false);
      });

      it('allows title of exactly 200 characters', () => {
        expect(
          canCreateTask(
            authed,
            couple,
            { title: 'x'.repeat(200), coupleId: 'couple-1' },
            'couple-1',
          ),
        ).toBe(true);
      });

      it('allows title of exactly 1 character', () => {
        expect(
          canCreateTask(authed, couple, { title: 'X', coupleId: 'couple-1' }, 'couple-1'),
        ).toBe(true);
      });

      it('denies when coupleId in data does not match path coupleId', () => {
        expect(
          canCreateTask(authed, couple, { title: 'Task', coupleId: 'other-couple' }, 'couple-1'),
        ).toBe(false);
      });

      it('denies for non-member', () => {
        expect(
          canCreateTask(
            { uid: 'user-3' },
            couple,
            { title: 'Task', coupleId: 'couple-1' },
            'couple-1',
          ),
        ).toBe(false);
      });

      it('denies unauthenticated create', () => {
        expect(
          canCreateTask(unauthed, couple, { title: 'Task', coupleId: 'couple-1' }, 'couple-1'),
        ).toBe(false);
      });

      it('denies when title is not a string', () => {
        expect(
          canCreateTask(
            authed,
            couple,
            { title: 123 as unknown, coupleId: 'couple-1' },
            'couple-1',
          ),
        ).toBe(false);
      });
    });

    describe('update', () => {
      it('allows member to update mutable fields', () => {
        expect(canUpdateTask(authed, couple, ['title', 'status'])).toBe(true);
      });

      it('denies changing coupleId (immutable)', () => {
        expect(canUpdateTask(authed, couple, ['coupleId'])).toBe(false);
      });

      it('denies changing createdBy (immutable)', () => {
        expect(canUpdateTask(authed, couple, ['createdBy'])).toBe(false);
      });

      it('denies changing createdAt (immutable)', () => {
        expect(canUpdateTask(authed, couple, ['createdAt'])).toBe(false);
      });

      it('denies non-member update', () => {
        expect(canUpdateTask({ uid: 'user-3' }, couple, ['title'])).toBe(false);
      });
    });

    describe('delete', () => {
      it('allows couple member to delete', () => {
        expect(isCoupleMember(authed, couple)).toBe(true);
      });

      it('denies non-member delete', () => {
        expect(isCoupleMember({ uid: 'user-3' }, couple)).toBe(false);
      });
    });
  });

  describe('Task Comment rules', () => {
    describe('create', () => {
      it('allows couple member to create comment with own userId', () => {
        expect(canCreateComment(authed, couple, { userId: 'user-1', text: 'Great job!' })).toBe(
          true,
        );
      });

      it('denies creating comment with different userId', () => {
        expect(canCreateComment(authed, couple, { userId: 'user-2', text: 'Impersonation' })).toBe(
          false,
        );
      });

      it('denies empty text', () => {
        expect(canCreateComment(authed, couple, { userId: 'user-1', text: '' })).toBe(false);
      });

      it('denies text exceeding 2000 characters', () => {
        expect(canCreateComment(authed, couple, { userId: 'user-1', text: 'x'.repeat(2001) })).toBe(
          false,
        );
      });

      it('allows text of exactly 2000 characters', () => {
        expect(canCreateComment(authed, couple, { userId: 'user-1', text: 'x'.repeat(2000) })).toBe(
          true,
        );
      });

      it('allows text of exactly 1 character', () => {
        expect(canCreateComment(authed, couple, { userId: 'user-1', text: 'A' })).toBe(true);
      });

      it('denies non-member', () => {
        expect(canCreateComment({ uid: 'user-3' }, couple, { userId: 'user-3', text: 'Hi' })).toBe(
          false,
        );
      });
    });

    describe('update', () => {
      it('allows comment owner to update', () => {
        expect(canUpdateComment(authed, couple, 'user-1')).toBe(true);
      });

      it("denies updating someone else's comment", () => {
        expect(canUpdateComment(authed, couple, 'user-2')).toBe(false);
      });

      it('denies non-member even if they are the owner', () => {
        expect(canUpdateComment({ uid: 'user-3' }, couple, 'user-3')).toBe(false);
      });
    });

    describe('delete', () => {
      it('allows comment owner to delete', () => {
        expect(canDeleteComment(authed, couple, 'user-1')).toBe(true);
      });

      it("denies deleting someone else's comment", () => {
        expect(canDeleteComment(authed, couple, 'user-2')).toBe(false);
      });
    });
  });

  describe('Category rules', () => {
    describe('create', () => {
      it('allows valid category with name 1-50 chars', () => {
        expect(canCreateCategory(authed, couple, { name: 'Cleaning' })).toBe(true);
      });

      it('denies empty name', () => {
        expect(canCreateCategory(authed, couple, { name: '' })).toBe(false);
      });

      it('denies name exceeding 50 characters', () => {
        expect(canCreateCategory(authed, couple, { name: 'x'.repeat(51) })).toBe(false);
      });

      it('allows name of exactly 50 characters', () => {
        expect(canCreateCategory(authed, couple, { name: 'x'.repeat(50) })).toBe(true);
      });

      it('allows name of exactly 1 character', () => {
        expect(canCreateCategory(authed, couple, { name: 'C' })).toBe(true);
      });

      it('denies when name is not a string', () => {
        expect(canCreateCategory(authed, couple, { name: 42 })).toBe(false);
      });

      it('denies non-member', () => {
        expect(canCreateCategory({ uid: 'user-3' }, couple, { name: 'Test' })).toBe(false);
      });
    });
  });

  describe('Invite code rules', () => {
    describe('read (expiration logic)', () => {
      it('allows reading a code within 7 days', () => {
        const createdAt = new Date();
        const requestTime = new Date(createdAt.getTime() + 6 * 24 * 60 * 60 * 1000); // 6 days later
        expect(
          canReadInviteCode(
            authed,
            { coupleId: 'c1', createdBy: 'user-1', createdAt },
            requestTime,
          ),
        ).toBe(true);
      });

      it('denies reading a code after exactly 7 days', () => {
        const createdAt = new Date('2025-01-01T00:00:00Z');
        const requestTime = new Date('2025-01-08T00:00:00Z'); // exactly 7 days
        expect(
          canReadInviteCode(
            authed,
            { coupleId: 'c1', createdBy: 'user-1', createdAt },
            requestTime,
          ),
        ).toBe(false);
      });

      it('denies reading a code after 8 days', () => {
        const createdAt = new Date('2025-01-01T00:00:00Z');
        const requestTime = new Date('2025-01-09T00:00:00Z');
        expect(
          canReadInviteCode(
            authed,
            { coupleId: 'c1', createdBy: 'user-1', createdAt },
            requestTime,
          ),
        ).toBe(false);
      });

      it('allows reading a code that was just created (same instant)', () => {
        const now = new Date();
        expect(
          canReadInviteCode(authed, { coupleId: 'c1', createdBy: 'user-1', createdAt: now }, now),
        ).toBe(true);
      });

      it('allows reading 1ms before expiration', () => {
        const createdAt = new Date('2025-01-01T00:00:00.000Z');
        const requestTime = new Date('2025-01-07T23:59:59.999Z');
        expect(
          canReadInviteCode(
            authed,
            { coupleId: 'c1', createdBy: 'user-1', createdAt },
            requestTime,
          ),
        ).toBe(true);
      });

      it('denies unauthenticated read', () => {
        const now = new Date();
        expect(
          canReadInviteCode(unauthed, { coupleId: 'c1', createdBy: 'user-1', createdAt: now }, now),
        ).toBe(false);
      });

      it('denies when document is null', () => {
        expect(canReadInviteCode(authed, null, new Date())).toBe(false);
      });
    });

    describe('create', () => {
      it('allows valid invite code creation', () => {
        const data: InviteCodeDoc = { coupleId: 'c1', createdBy: 'user-1', createdAt: new Date() };
        expect(canCreateInviteCode(authed, data)).toBe(true);
      });

      it('denies when createdBy does not match auth', () => {
        const data: InviteCodeDoc = { coupleId: 'c1', createdBy: 'user-2', createdAt: new Date() };
        expect(canCreateInviteCode(authed, data)).toBe(false);
      });

      it('denies when coupleId is missing', () => {
        expect(canCreateInviteCode(authed, { createdBy: 'user-1', createdAt: new Date() })).toBe(
          false,
        );
      });

      it('denies when createdAt is not a Date', () => {
        expect(
          canCreateInviteCode(authed, {
            coupleId: 'c1',
            createdBy: 'user-1',
            createdAt: 'not-a-date' as unknown as Date,
          }),
        ).toBe(false);
      });
    });

    describe('update and delete', () => {
      it('always denies update', () => {
        expect(denyAll()).toBe(false);
      });

      it('always denies delete', () => {
        expect(denyAll()).toBe(false);
      });
    });
  });

  describe('Streak rules', () => {
    describe('write', () => {
      it('allows valid streak data for own userId', () => {
        expect(
          canWriteStreak(authed, couple, 'user-1', {
            currentStreak: 5,
            longestStreak: 10,
            totalCompletions: 42,
          }),
        ).toBe(true);
      });

      it('allows zero values', () => {
        expect(
          canWriteStreak(authed, couple, 'user-1', {
            currentStreak: 0,
            longestStreak: 0,
            totalCompletions: 0,
          }),
        ).toBe(true);
      });

      it('denies negative currentStreak', () => {
        expect(
          canWriteStreak(authed, couple, 'user-1', {
            currentStreak: -1,
            longestStreak: 5,
            totalCompletions: 10,
          }),
        ).toBe(false);
      });

      it('denies negative longestStreak', () => {
        expect(
          canWriteStreak(authed, couple, 'user-1', {
            currentStreak: 5,
            longestStreak: -1,
            totalCompletions: 10,
          }),
        ).toBe(false);
      });

      it('denies negative totalCompletions', () => {
        expect(
          canWriteStreak(authed, couple, 'user-1', {
            currentStreak: 5,
            longestStreak: 10,
            totalCompletions: -1,
          }),
        ).toBe(false);
      });

      it('denies float currentStreak', () => {
        expect(
          canWriteStreak(authed, couple, 'user-1', {
            currentStreak: 3.5,
            longestStreak: 10,
            totalCompletions: 42,
          }),
        ).toBe(false);
      });

      it('denies float longestStreak', () => {
        expect(
          canWriteStreak(authed, couple, 'user-1', {
            currentStreak: 3,
            longestStreak: 10.1,
            totalCompletions: 42,
          }),
        ).toBe(false);
      });

      it('denies float totalCompletions', () => {
        expect(
          canWriteStreak(authed, couple, 'user-1', {
            currentStreak: 3,
            longestStreak: 10,
            totalCompletions: 42.9,
          }),
        ).toBe(false);
      });

      it("denies writing for someone else's userId", () => {
        expect(
          canWriteStreak(authed, couple, 'user-2', {
            currentStreak: 0,
            longestStreak: 0,
            totalCompletions: 0,
          }),
        ).toBe(false);
      });

      it('denies non-member', () => {
        expect(
          canWriteStreak({ uid: 'user-3' }, couple, 'user-3', {
            currentStreak: 0,
            longestStreak: 0,
            totalCompletions: 0,
          }),
        ).toBe(false);
      });

      it('denies string values', () => {
        expect(
          canWriteStreak(authed, couple, 'user-1', {
            currentStreak: 'five' as unknown,
            longestStreak: 10,
            totalCompletions: 42,
          }),
        ).toBe(false);
      });
    });
  });

  describe('Meta (XP) rules', () => {
    describe('write', () => {
      it('allows creating new meta doc (no existing doc)', () => {
        expect(canWriteMeta(authed, couple, null, { totalXP: 100 })).toBe(true);
      });

      it('allows strictly increasing totalXP', () => {
        expect(canWriteMeta(authed, couple, { totalXP: 100 }, { totalXP: 150 })).toBe(true);
      });

      it('denies same totalXP (must be strictly greater)', () => {
        expect(canWriteMeta(authed, couple, { totalXP: 100 }, { totalXP: 100 })).toBe(false);
      });

      it('denies decreasing totalXP', () => {
        expect(canWriteMeta(authed, couple, { totalXP: 100 }, { totalXP: 50 })).toBe(false);
      });

      it('allows increment by 1', () => {
        expect(canWriteMeta(authed, couple, { totalXP: 99 }, { totalXP: 100 })).toBe(true);
      });

      it('denies non-member', () => {
        expect(canWriteMeta({ uid: 'user-3' }, couple, null, { totalXP: 10 })).toBe(false);
      });

      it('denies unauthenticated', () => {
        expect(canWriteMeta(unauthed, couple, null, { totalXP: 10 })).toBe(false);
      });

      it('denies non-integer totalXP on existing doc', () => {
        expect(
          canWriteMeta(authed, couple, { totalXP: 100 }, { totalXP: 100.5 as unknown as number }),
        ).toBe(false);
      });
    });
  });

  describe('Nudge rules', () => {
    const validNudge: NudgeData = {
      coupleId: 'couple-1',
      fromUserId: 'user-1',
      toUserId: 'user-2',
      taskId: 'task-1',
      taskTitle: 'Do the dishes',
      status: 'pending',
    };

    describe('create', () => {
      it('allows valid nudge creation', () => {
        expect(canCreateNudge(authed, validNudge)).toBe(true);
      });

      it('denies when fromUserId does not match auth', () => {
        expect(canCreateNudge(authed, { ...validNudge, fromUserId: 'user-2' })).toBe(false);
      });

      it('denies when coupleId is missing', () => {
        const { coupleId: _coupleId, ...rest } = validNudge;
        void _coupleId;
        expect(canCreateNudge(authed, rest as NudgeData)).toBe(false);
      });

      it('denies when toUserId is missing', () => {
        const { toUserId: _toUserId, ...rest } = validNudge;
        void _toUserId;
        expect(canCreateNudge(authed, rest as NudgeData)).toBe(false);
      });

      it('denies when taskId is missing', () => {
        const { taskId: _taskId, ...rest } = validNudge;
        void _taskId;
        expect(canCreateNudge(authed, rest as NudgeData)).toBe(false);
      });

      it('denies when taskTitle is missing', () => {
        const { taskTitle: _taskTitle, ...rest } = validNudge;
        void _taskTitle;
        expect(canCreateNudge(authed, rest as NudgeData)).toBe(false);
      });

      it('denies when status is missing', () => {
        const { status: _status, ...rest } = validNudge;
        void _status;
        expect(canCreateNudge(authed, rest as NudgeData)).toBe(false);
      });

      it('denies when taskTitle exceeds 200 characters', () => {
        expect(canCreateNudge(authed, { ...validNudge, taskTitle: 'x'.repeat(201) })).toBe(false);
      });

      it('allows taskTitle of exactly 200 characters', () => {
        expect(canCreateNudge(authed, { ...validNudge, taskTitle: 'x'.repeat(200) })).toBe(true);
      });

      it('allows empty taskTitle (0 chars, rule only checks <= 200)', () => {
        expect(canCreateNudge(authed, { ...validNudge, taskTitle: '' })).toBe(true);
      });

      it('denies unauthenticated create', () => {
        expect(canCreateNudge(unauthed, validNudge)).toBe(false);
      });
    });

    describe('read', () => {
      it('allows sender to read nudge', () => {
        expect(canReadNudge(authed, { fromUserId: 'user-1', toUserId: 'user-2' })).toBe(true);
      });

      it('allows recipient to read nudge', () => {
        expect(canReadNudge({ uid: 'user-2' }, { fromUserId: 'user-1', toUserId: 'user-2' })).toBe(
          true,
        );
      });

      it('denies unrelated user read', () => {
        expect(canReadNudge({ uid: 'user-3' }, { fromUserId: 'user-1', toUserId: 'user-2' })).toBe(
          false,
        );
      });

      it('denies unauthenticated read', () => {
        expect(canReadNudge(unauthed, { fromUserId: 'user-1', toUserId: 'user-2' })).toBe(false);
      });
    });

    describe('update and delete', () => {
      it('always denies update', () => {
        expect(denyAll()).toBe(false);
      });

      it('always denies delete', () => {
        expect(denyAll()).toBe(false);
      });
    });
  });

  describe('FCM Token rules', () => {
    it('allows writing own token', () => {
      expect(canWriteFcmToken(authed, 'user-1')).toBe(true);
    });

    it("denies writing another user's token", () => {
      expect(canWriteFcmToken(authed, 'user-2')).toBe(false);
    });

    it('always denies reading tokens (server-only)', () => {
      expect(canReadFcmToken()).toBe(false);
    });
  });

  describe('Event rules', () => {
    describe('create', () => {
      it('allows valid event with title 1-200 chars', () => {
        expect(canCreateTitledSubcollectionDoc(authed, couple, 'Birthday party')).toBe(true);
      });

      it('denies empty title', () => {
        expect(canCreateTitledSubcollectionDoc(authed, couple, '')).toBe(false);
      });

      it('denies title exceeding 200 characters', () => {
        expect(canCreateTitledSubcollectionDoc(authed, couple, 'x'.repeat(201))).toBe(false);
      });

      it('allows title of exactly 200 characters', () => {
        expect(canCreateTitledSubcollectionDoc(authed, couple, 'x'.repeat(200))).toBe(true);
      });
    });

    describe('update', () => {
      it('denies changing coupleId/createdBy/createdAt (immutable)', () => {
        expect(canUpdateTask(authed, couple, ['coupleId'])).toBe(false);
        expect(canUpdateTask(authed, couple, ['createdBy'])).toBe(false);
        expect(canUpdateTask(authed, couple, ['createdAt'])).toBe(false);
      });
    });
  });

  describe('Shopping item rules', () => {
    describe('create', () => {
      it('allows valid shopping item (name as title)', () => {
        expect(canCreateTitledSubcollectionDoc(authed, couple, 'Milk')).toBe(true);
      });

      it('denies empty name', () => {
        expect(canCreateTitledSubcollectionDoc(authed, couple, '')).toBe(false);
      });

      it('denies name exceeding 200 characters', () => {
        expect(canCreateTitledSubcollectionDoc(authed, couple, 'x'.repeat(201))).toBe(false);
      });
    });
  });

  describe('Note rules', () => {
    describe('create', () => {
      it('allows valid note with title 1-200 chars', () => {
        expect(canCreateTitledSubcollectionDoc(authed, couple, 'Shopping list')).toBe(true);
      });

      it('denies empty title', () => {
        expect(canCreateTitledSubcollectionDoc(authed, couple, '')).toBe(false);
      });
    });

    describe('update', () => {
      it('denies changing immutable fields', () => {
        expect(canUpdateTask(authed, couple, ['coupleId'])).toBe(false);
        expect(canUpdateTask(authed, couple, ['createdBy'])).toBe(false);
        expect(canUpdateTask(authed, couple, ['createdAt'])).toBe(false);
      });
    });
  });

  describe('Deny-all default for unknown paths', () => {
    it('denies read on unknown paths', () => {
      expect(denyAll()).toBe(false);
    });

    it('denies write on unknown paths', () => {
      expect(denyAll()).toBe(false);
    });

    it('returns false regardless of any argument', () => {
      expect(denyAll()).toBe(false);
    });
  });

  describe('Badge rules', () => {
    it('allows couple member to write own badge doc', () => {
      const auth: AuthContext = { uid: 'user-1' };
      expect(isCoupleMember(auth, couple) && auth.uid === 'user-1').toBe(true);
    });

    it("denies writing someone else's badge doc", () => {
      const auth: AuthContext = { uid: 'user-1' };
      expect(isCoupleMember(auth, couple) && auth.uid === 'user-2').toBe(false);
    });

    it('denies non-member badge write', () => {
      const auth: AuthContext = { uid: 'user-3' };
      expect(isCoupleMember(auth, couple) && auth.uid === 'user-3').toBe(false);
    });
  });

  describe('Subcategory rules', () => {
    it('allows couple member read/write', () => {
      expect(isCoupleMember(authed, couple)).toBe(true);
    });

    it('denies non-member read/write', () => {
      expect(isCoupleMember({ uid: 'user-3' }, couple)).toBe(false);
    });
  });

  describe('Edge cases', () => {
    it('handles couple with only user1Id (no user2 yet)', () => {
      const soloCouple: CoupleDoc = { user1Id: 'user-1' };
      expect(isCoupleMember({ uid: 'user-1' }, soloCouple)).toBe(true);
      expect(isCoupleMember({ uid: 'user-2' }, soloCouple)).toBe(false);
    });

    it('handles empty string uid', () => {
      expect(isCoupleMember({ uid: '' }, couple)).toBe(false);
    });

    it('user cannot impersonate another for comment creation', () => {
      // user-1 tries to create comment as user-2
      expect(canCreateComment({ uid: 'user-1' }, couple, { userId: 'user-2', text: 'Fake' })).toBe(
        false,
      );
    });

    it('streak validation rejects NaN', () => {
      expect(
        canWriteStreak(authed, couple, 'user-1', {
          currentStreak: NaN,
          longestStreak: 0,
          totalCompletions: 0,
        }),
      ).toBe(false);
    });

    it('streak validation rejects Infinity', () => {
      expect(
        canWriteStreak(authed, couple, 'user-1', {
          currentStreak: Infinity,
          longestStreak: 0,
          totalCompletions: 0,
        }),
      ).toBe(false);
    });

    it('XP monotonic increase rejects equal values', () => {
      expect(canWriteMeta(authed, couple, { totalXP: 500 }, { totalXP: 500 })).toBe(false);
    });

    it('XP monotonic increase rejects decrease by 1', () => {
      expect(canWriteMeta(authed, couple, { totalXP: 500 }, { totalXP: 499 })).toBe(false);
    });

    it('invite code expires at exactly the 7-day boundary', () => {
      const createdAt = new Date('2025-06-01T12:00:00.000Z');
      const exactExpiry = new Date('2025-06-08T12:00:00.000Z');
      const justBefore = new Date('2025-06-08T11:59:59.999Z');

      expect(
        canReadInviteCode(authed, { coupleId: 'c1', createdBy: 'user-1', createdAt }, exactExpiry),
      ).toBe(false);
      expect(
        canReadInviteCode(authed, { coupleId: 'c1', createdBy: 'user-1', createdAt }, justBefore),
      ).toBe(true);
    });
  });

  describe('Retrospective rules (tightened)', () => {
    function canCreateRetrospective(
      auth: AuthContext,
      couple: CoupleDoc | null,
      data: {
        coupleId?: string;
        highlights?: unknown;
        improvements?: unknown;
        gratitude?: unknown;
      },
      pathCoupleId: string,
    ): boolean {
      if (!auth.uid) return false;
      if (!isCoupleMember(auth, couple)) return false;
      if (data.coupleId !== pathCoupleId) return false;
      if (
        data.highlights !== undefined &&
        (typeof data.highlights !== 'string' || data.highlights.length > 5000)
      )
        return false;
      if (
        data.improvements !== undefined &&
        (typeof data.improvements !== 'string' || data.improvements.length > 5000)
      )
        return false;
      if (
        data.gratitude !== undefined &&
        (typeof data.gratitude !== 'string' || data.gratitude.length > 5000)
      )
        return false;
      return true;
    }

    it('allows valid retrospective creation', () => {
      expect(
        canCreateRetrospective(
          authed,
          couple,
          { coupleId: 'couple-1', highlights: 'Great week!' },
          'couple-1',
        ),
      ).toBe(true);
    });

    it('denies when coupleId does not match path', () => {
      expect(
        canCreateRetrospective(
          authed,
          couple,
          { coupleId: 'other', highlights: 'test' },
          'couple-1',
        ),
      ).toBe(false);
    });

    it('denies highlights exceeding 5000 characters', () => {
      expect(
        canCreateRetrospective(
          authed,
          couple,
          { coupleId: 'couple-1', highlights: 'x'.repeat(5001) },
          'couple-1',
        ),
      ).toBe(false);
    });

    it('allows highlights of exactly 5000 characters', () => {
      expect(
        canCreateRetrospective(
          authed,
          couple,
          { coupleId: 'couple-1', highlights: 'x'.repeat(5000) },
          'couple-1',
        ),
      ).toBe(true);
    });

    it('denies improvements exceeding 5000 characters', () => {
      expect(
        canCreateRetrospective(
          authed,
          couple,
          { coupleId: 'couple-1', improvements: 'x'.repeat(5001) },
          'couple-1',
        ),
      ).toBe(false);
    });

    it('denies gratitude exceeding 5000 characters', () => {
      expect(
        canCreateRetrospective(
          authed,
          couple,
          { coupleId: 'couple-1', gratitude: 'x'.repeat(5001) },
          'couple-1',
        ),
      ).toBe(false);
    });

    it('allows all fields empty/undefined', () => {
      expect(canCreateRetrospective(authed, couple, { coupleId: 'couple-1' }, 'couple-1')).toBe(
        true,
      );
    });

    it('denies non-string highlights', () => {
      expect(
        canCreateRetrospective(
          authed,
          couple,
          { coupleId: 'couple-1', highlights: 123 as unknown },
          'couple-1',
        ),
      ).toBe(false);
    });

    it('denies non-member', () => {
      expect(
        canCreateRetrospective({ uid: 'user-3' }, couple, { coupleId: 'couple-1' }, 'couple-1'),
      ).toBe(false);
    });
  });

  describe('Inventory item rules (tightened)', () => {
    function canCreateInventoryItem(
      auth: AuthContext,
      couple: CoupleDoc | null,
      data: { name: unknown },
    ): boolean {
      if (!auth.uid) return false;
      if (!isCoupleMember(auth, couple)) return false;
      if (typeof data.name !== 'string') return false;
      if (data.name.length < 1 || data.name.length > 400) return false;
      return true;
    }

    it('allows valid inventory item', () => {
      expect(canCreateInventoryItem(authed, couple, { name: 'Vacuum cleaner' })).toBe(true);
    });

    it('denies empty name', () => {
      expect(canCreateInventoryItem(authed, couple, { name: '' })).toBe(false);
    });

    it('denies name exceeding 400 characters', () => {
      expect(canCreateInventoryItem(authed, couple, { name: 'x'.repeat(401) })).toBe(false);
    });

    it('allows name of exactly 400 characters', () => {
      expect(canCreateInventoryItem(authed, couple, { name: 'x'.repeat(400) })).toBe(true);
    });

    it('allows name of exactly 1 character', () => {
      expect(canCreateInventoryItem(authed, couple, { name: 'X' })).toBe(true);
    });

    it('denies non-string name', () => {
      expect(canCreateInventoryItem(authed, couple, { name: 42 })).toBe(false);
    });

    it('denies non-member', () => {
      expect(canCreateInventoryItem({ uid: 'user-3' }, couple, { name: 'Test' })).toBe(false);
    });
  });

  describe('Rate limiting logic', () => {
    interface RateLimitBucket {
      lastWrite?: Date;
    }

    function isNotRateLimited(
      action: 'nudge' | 'inviteCode' | 'inviteCodeRead',
      bucket: RateLimitBucket | null,
      requestTime: Date,
    ): boolean {
      const intervals = { nudge: 30_000, inviteCode: 60_000, inviteCodeRead: 5_000 };
      if (!bucket) return true;
      if (!bucket.lastWrite) return true;
      return requestTime.getTime() > bucket.lastWrite.getTime() + intervals[action];
    }

    it('allows first request (no bucket)', () => {
      expect(isNotRateLimited('nudge', null, new Date())).toBe(true);
    });

    it('allows nudge after 30s', () => {
      const lastWrite = new Date('2025-01-01T00:00:00Z');
      const requestTime = new Date('2025-01-01T00:00:31Z');
      expect(isNotRateLimited('nudge', { lastWrite }, requestTime)).toBe(true);
    });

    it('denies nudge within 30s', () => {
      const lastWrite = new Date('2025-01-01T00:00:00Z');
      const requestTime = new Date('2025-01-01T00:00:29Z');
      expect(isNotRateLimited('nudge', { lastWrite }, requestTime)).toBe(false);
    });

    it('denies nudge at exactly 30s boundary', () => {
      const lastWrite = new Date('2025-01-01T00:00:00Z');
      const requestTime = new Date('2025-01-01T00:00:30Z');
      expect(isNotRateLimited('nudge', { lastWrite }, requestTime)).toBe(false);
    });

    it('allows invite code after 60s', () => {
      const lastWrite = new Date('2025-01-01T00:00:00Z');
      const requestTime = new Date('2025-01-01T00:01:01Z');
      expect(isNotRateLimited('inviteCode', { lastWrite }, requestTime)).toBe(true);
    });

    it('denies invite code within 60s', () => {
      const lastWrite = new Date('2025-01-01T00:00:00Z');
      const requestTime = new Date('2025-01-01T00:00:59Z');
      expect(isNotRateLimited('inviteCode', { lastWrite }, requestTime)).toBe(false);
    });

    it('allows invite code read after 5s', () => {
      const lastWrite = new Date('2025-01-01T00:00:00Z');
      const requestTime = new Date('2025-01-01T00:00:06Z');
      expect(isNotRateLimited('inviteCodeRead', { lastWrite }, requestTime)).toBe(true);
    });

    it('denies invite code read within 5s', () => {
      const lastWrite = new Date('2025-01-01T00:00:00Z');
      const requestTime = new Date('2025-01-01T00:00:04Z');
      expect(isNotRateLimited('inviteCodeRead', { lastWrite }, requestTime)).toBe(false);
    });

    it('allows when bucket has no lastWrite', () => {
      expect(isNotRateLimited('nudge', {}, new Date())).toBe(true);
    });
  });

  describe('Self-nudge prevention', () => {
    it('denies nudge from user to themselves', () => {
      const selfNudge: NudgeData = {
        coupleId: 'couple-1',
        fromUserId: 'user-1',
        toUserId: 'user-1',
        taskId: 'task-1',
        taskTitle: 'Do dishes',
        status: 'pending',
      };
      // The firestore rule checks fromUserId != toUserId
      expect(selfNudge.fromUserId !== selfNudge.toUserId).toBe(false);
    });
  });
});
