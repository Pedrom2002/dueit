/**
 * Cloud Functions entrypoint for Dueit.
 *
 * Each function is declared in its own module and re-exported here so that
 * `firebase deploy --only functions:cleanupInviteCodes` works without any
 * central dispatch.
 */
import { initializeApp } from 'firebase-admin/app';

initializeApp();

export { cleanupInviteCodes, cleanupOldNudges } from './scheduled/cleanup';
export { sendDailyBriefing } from './scheduled/dailyBriefing';
export { onTaskCompletedNotify } from './triggers/onTaskCompleted';
export { onNudgeCreatedPush } from './triggers/onNudgeCreated';
export { syncCoupleClaim } from './triggers/onUserCoupleChange';
export { onTaskCompletedAwardXp } from './triggers/awardXp';
export { dissolveCouple, purgeDissolvedCouples } from './couples/dissolve';
export { getShareCardUrl } from './couples/shareCardUrl';
