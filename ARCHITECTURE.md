# Dueit Architecture

## Overview

Dueit is a shared task management app for couples built with React Native (Expo SDK 55) and Firebase. The architecture prioritizes real-time sync, offline resilience, and type safety.

## Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | React Native 0.83 + Expo SDK 55 | Cross-platform with native performance |
| Routing | Expo Router (file-based) | Type-safe navigation, deep links |
| Backend | Firebase (Auth + Firestore) | Real-time sync, zero backend ops |
| Server State | TanStack Query v5 | Caching, optimistic updates, dedup |
| Client State | Zustand | Lightweight, no boilerplate |
| Forms | React Hook Form + Zod | Type-safe validation |
| UI | React Native Paper (MD3) | Material Design 3 components |
| Animations | Reanimated + Gesture Handler | Native thread animations |
| i18n | i18next + react-i18next | Full PT/EN support |
| Persistence | MMKV | Fast synchronous key-value storage |
| Monitoring | Sentry (@sentry/react-native) | Error tracking, performance, session replay |
| Offline | TanStack Query Persist + NetInfo | Cache persistence, network detection |
| E2E Testing | Maestro | YAML-based native UI test flows |

## Directory Structure

```
src/
├── components/       # Reusable UI components (TaskCard, QuickAdd, etc.)
├── hooks/            # Custom hooks (useTasks, useCategories, useCouple)
├── services/         # Firebase CRUD operations (taskService, coupleService)
├── stores/           # Zustand stores (authStore, uiStore, toastStore)
├── theme/            # Colors, spacing, typography tokens
├── i18n/             # Translation files (pt.ts, en.ts)
├── types/            # TypeScript type definitions
├── utils/            # Pure utility functions (recurrence, errors, logger)
├── validation/       # Zod schemas for input validation
└── providers/        # React context providers (QueryProvider)

app/
├── (auth)/           # Auth screens (login, register, pairing)
├── (tabs)/           # Tab screens (today, tasks, create, stats, account)
├── task/             # Task detail & creation screens
├── _layout.tsx       # Root layout with providers and auth gate
└── +not-found.tsx    # 404 screen
```

## Data Flow

```
Firebase Auth ──onAuthStateChanged──> useAuthStateListener ──> authStore (Zustand)
                                                                    │
Firestore ──onSnapshot──> subscribeTasks ──> queryClient.setQueryData ──> useTasks hook
                                                                              │
                                                                         Screen Components
                                                                              │
                                                                    useMutation (optimistic)
                                                                              │
                                                                    taskService.createTask
                                                                              │
                                                                         Firestore
```

### Real-Time Sync Strategy

1. **Initial fetch**: TanStack Query fetches tasks via `fetchTasks()`
2. **Real-time updates**: `subscribeTasks()` listens via Firestore `onSnapshot`
3. **Cache population**: Snapshot updates are pushed directly into the query cache via `queryClient.setQueryData()`
4. **Optimistic updates**: Mutations update the cache immediately, rolling back on error
5. **Stale time**: Set to `Infinity` because real-time subscriptions keep data fresh

## Authentication Flow

```
App Start
  │
  ├─ Not authenticated ──> Login/Register screens
  │
  ├─ Authenticated, no coupleId ──> Pairing screen
  │
  └─ Authenticated + coupleId ──> Tab screens
```

The `AuthGate` component in `_layout.tsx` handles all routing decisions based on auth state.

## State Management

### Zustand Stores (Client State)
- **authStore**: User, couple, partner data + auth state
- **uiStore**: UI preferences (category filter, sort, theme, language) — persisted via MMKV
- **toastStore**: Global toast notification messages
- **subscriptionStore**: RevenueCat subscription state + entitlements
- **celebrationStore**: Task completion celebration (streak, badge, XP) state
- **createFormStore**: Create task form draft state

### TanStack Query (Server State)
- **tasks**: Real-time synced via `onSnapshot`, optimistic mutations
- **categories**: Real-time synced, batch seeding for new couples
- **events**: Real-time synced calendar events
- **notes**: Real-time synced shared notes
- **shopping**: Real-time synced shopping items with toggleCheck

## Security Model

### Firestore Rules
- All data scoped to `couples/{coupleId}` — users can only access their own couple's data
- Helper function `isCoupleMember()` validates membership on every read/write
- Field validation enforced at the rules level (string length, type checks)

### Rate Limiting (Firestore Rules)
- **Nudges**: 30-second cooldown per user via `rateLimits/{userId}/buckets/nudge`
- **Invite codes**: 60-second cooldown per user via `rateLimits/{userId}/buckets/inviteCode`
- Helper function `isNotRateLimited(action)` checks timestamp intervals
- Client writes bucket timestamp after each rate-limited operation

### Client-Side
- **Zod schemas** validate all user input before submission
- **Safe text regex** (`/^[^<>]*$/`) blocks HTML/script injection
- **Firestore ID validation** prevents path traversal
- **Invite codes** generated with `crypto.getRandomValues()` (12 uppercase alphanumeric chars, 7-day expiry)
- **Atomic operations**: `writeBatch` for category seeding, `runTransaction` for couple joining
- **Firebase App Check**: ReCaptcha Enterprise in production, debug token in development

## Offline Support

The app is designed for offline resilience using a multi-layer strategy:

### Cache Persistence

TanStack Query cache is persisted to MMKV via `PersistQueryClientProvider` in `src/providers/QueryProvider.tsx`:

- **Persisted queries**: Only `tasks` and `categories` (filtered via `shouldDehydrateQuery`)
- **Max age**: 7 days — stale cache is discarded on app restart
- **Storage**: Dedicated MMKV instance (`dueit-query-cache`) in `src/utils/queryPersister.ts`
- **Mutation mode**: `networkMode: 'offlineFirst'` — mutations execute immediately using local cache

### Network Detection

`src/hooks/useNetworkState.ts` monitors connectivity via `@react-native-community/netinfo`:

```
NetInfo.addEventListener
  │
  ├─ Updates Zustand store (useNetworkStore.isConnected)
  │
  └─ Syncs with TanStack Query (onlineManager.setOnline)
       │
       └─ Automatically pauses/resumes pending mutations
```

### Offline Mutation Queue

`src/utils/offlineMutationQueue.ts` provides an MMKV-backed queue for mutations that fail while offline:

- **enqueueMutation()**: Adds mutation with auto-generated ID and timestamp
- **getQueue()**: Returns ordered queue from MMKV
- **removeMutation(id)**: Removes a specific entry after successful replay
- **clearQueue()**: Empties the entire queue

`src/hooks/useOfflineSync.ts` processes the queue when connectivity returns, replaying mutations in order and stopping on the first error to maintain consistency.

### Offline UI

`src/components/OfflineBanner.tsx` displays an animated banner ("Sem ligação à internet" / "No internet connection") when offline, using Reanimated for smooth slide-in/out and `accessibilityLiveRegion="assertive"` for screen readers.

## Monitoring & Error Tracking

Production error tracking is handled by Sentry (`@sentry/react-native`).

### Initialization

Sentry is initialized at the module level in `app/_layout.tsx` before any component renders:

```ts
Sentry.init({
  dsn: Constants.expoConfig?.extra?.sentryDsn,
  enabled: !__DEV__,
  tracesSampleRate: 0.2,
  enableAutoSessionTracking: true,
});

export default Sentry.wrap(RootLayout);
```

### Integration Points

| Location | What is tracked |
|----------|----------------|
| `src/utils/logger.ts` | All `warn()` and `error()` calls are forwarded to Sentry in production |
| `src/hooks/useAuth.ts` | `Sentry.setUser()` on login, `Sentry.setUser(null)` on logout |
| `src/providers/QueryProvider.tsx` | Mutation errors added as Sentry breadcrumbs |
| `src/components/ErrorBoundary.tsx` | React render errors captured via `Sentry.wrap()` on root layout |

### Logger Behavior

`src/utils/logger.ts` acts as the bridge between application code and Sentry:

- **Development**: All levels log to console with timestamps and context
- **Production**: `info()` adds Sentry breadcrumbs, `warn()` sends `captureMessage`, `error()` sends `captureException`

### Source Maps

The `@sentry/react-native/expo` plugin in `app.config.ts` automatically uploads source maps during EAS builds, enabling readable stack traces in the Sentry dashboard.

## Error Handling

```
Error occurs
  │
  ├─ Firebase Auth error ──> getAuthErrorMessage() ──> i18n translated message
  │
  ├─ Service error ──> getServiceErrorMessage() ──> i18n translated message
  │
  ├─ React render error ──> ErrorBoundary ──> recovery UI
  │
  └─ All errors ──> logger.error() ──> console (dev) / Sentry (prod)
```

## Testing Strategy

### Unit & Integration Tests (Jest)

117 test suites with 487 tests, coverage thresholds at 70% branches / 80% functions/lines/statements:

| Category | Suites | Coverage |
|----------|--------|----------|
| Components | 47 | All major UI components including TaskCard, QuickAdd, EmptyState, etc. |
| Hooks | 16 | useAuth, useCouple, useTasks, useCategories, useNetworkState, useShopping, etc. |
| Services | 23 | taskService, categoryService, coupleService, nudgeService, aiTaskService, etc. |
| Stores | 6 | authStore, uiStore, toastStore, subscriptionStore, celebrationStore, createFormStore |
| Utils | 17 | recurrence, errors, logger, inviteCode, dateFormat, assignee, offlineMutationQueue, etc. |
| Validation | 3 | schemas, firestoreId, aiSchemas |
| i18n | 2 | completeness (all keys in PT/EN), accessibility strings |
| Integration | 3 | taskLifecycle, couplingFlow, offlineFlow (mutation queue + network store) |

### E2E Tests (Maestro)

37 YAML-based end-to-end flows in `e2e/flows/` testing all user paths against Firebase emulators:

```
e2e/flows/
├── auth/          login (3 variants), register (3 variants), logout, onboarding, pairing
├── tasks/         quick-add, create (3 variants), complete, delete, edit, detail,
│                  subtasks, comments, recurrence, search/sort, XP verification
├── calendar/      create-event
├── categories/    filter by category
├── navigation/    more-tab (all sub-screens)
├── notes/         create-note, note-detail (edit/pin/delete)
├── offline/       offline-banner (airplane mode, queued sync)
├── settings/      account-profile, theme-language, dark-mode, language-switch, gdpr-export
├── shopping/      add-item
├── stats/         extended-stats (period/badges/streaks)
└── ai/            ai-wizard
```

**Running E2E tests:**
```bash
# With Firebase emulators (isolated, reproducible)
npm run e2e:emulators

# Against a running dev server
npm run e2e
```

**Firebase Emulator support**: `src/services/firebase.ts` detects `USE_FIREBASE_EMULATOR=true` and connects Auth (port 9099) and Firestore (port 8080) to local emulators.

## CI/CD Pipeline

### Continuous Integration (`.github/workflows/ci.yml`)

Runs on push to `main`/`master` and all PRs with 5 parallel jobs:

```
install (npm ci + cache node_modules)
  │
  ├─ lint-typecheck ─── ESLint + TypeScript + npm audit (parallel)
  │
  ├─ test ──────────── Jest with coverage report + artifacts (parallel)
  │
  ├─ build-check ───── Expo web export (parallel)
  │
  └─ e2e ──────────── Maestro on Android emulator (API 34, x86_64) (parallel)
```

Additional CI workflows:
- **CodeQL** — Weekly security scanning
- **Dependabot** — Weekly npm, monthly GH Actions updates

### Preview Builds (`.github/workflows/preview.yml`)

On pull requests: triggers EAS preview build (Android APK) and comments the PR with build info. Requires `EXPO_TOKEN` secret.

### Release Automation (`.github/workflows/release.yml`)

On tag push (`v*`): runs quality checks → EAS production build → creates GitHub Release with auto-generated changelog.

## Key Patterns

- **React.memo** on expensive list item components (TaskCard, CategoryChips)
- **useCallback** on all event handlers passed to child components
- **FlatList + getItemLayout** for virtualized lists with known item dimensions
- **FlashList** for large dynamic task lists (estimatedItemSize)
- **Centralized error mapping** via `src/utils/errors.ts`
- **Centralized logging** via `src/utils/logger.ts`
- **Localized date formatting** via `src/utils/dateFormat.ts`
- **Reduced motion** via `useReducedMotion()` hook — disables Reanimated animations when system prefers
- **RTL support** via i18n `languageChanged` listener — auto-applies `I18nManager.forceRTL()`
- **WCAG AA colors** — coral (#C75639, 4.6:1) and teal (#3A7FA8, 5.1:1) contrast ratios on white
- **Rate limiting** — Firestore rules with `rateLimits/{userId}/buckets/{action}` timestamp-based cooldowns

## Troubleshooting

### "Firebase not initialized"
Ensure `.env` has all `FIREBASE_*` variables set. Copy from `.env.example`.

### Tests fail with "Cannot use import statement outside a module"
The Jest config uses `babel-jest` with `babel-preset-expo`. Don't use `jest-expo` preset with Jest 30+ (incompatible with Expo 55).

### "MMKV not available" errors in tests
Mock MMKV in test files: `jest.mock('react-native-mmkv', () => ({ createMMKV: () => ({ getString: () => null, set: jest.fn(), remove: jest.fn() }) }))`.

### Firestore permission denied
Check that the authenticated user's `coupleId` matches the document path. Review `firestore.rules`.
