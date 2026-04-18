# Deploy & Release — Dueit

This document is the single source of truth for releasing Dueit. If something
here contradicts a `README` or an older doc, **this wins**.

## TL;DR

```bash
# Bump version, commit, tag
node scripts/bump-version.mjs patch     # or minor / major
git push --follow-tags                  # triggers .github/workflows/release.yml

# Or manually:
eas build --profile production --platform all
eas submit --profile production --platform all
```

OTA (JS-only) update, same runtime version:

```bash
eas update --channel production --message "fix: copy"
```

## Runtime versions & update policy

`app.config.ts`:

```ts
runtimeVersion: { policy: 'appVersion' }
updates.url: https://u.expo.dev/${EAS_PROJECT_ID}
```

- **SemVer patch (1.0.0 → 1.0.1)**: same native runtime → `eas update` is enough; no store upload.
- **SemVer minor/major**: treat as native release → full `eas build` + `eas submit`.
- Any change that touches `ios.infoPlist`, `android.permissions`, a native
  plugin config, or adds a module is a **native** change — bump version.

## Channels

| Channel | Build profile | Audience | Notes |
|---|---|---|---|
| `development` | development | Internal devs with dev client | `USE_FIREBASE_EMULATOR=true` supported |
| `preview` | preview | Internal testers (APK + TestFlight internal) | Closer to prod; App Check enforced |
| `production` | production | Store users | autoIncrement on, `app-bundle` for Android |

## Pre-submission checklist (copy into release PR)

### Shared
- [ ] `ENCRYPTION_PEPPER` set in EAS Secrets (min 32 hex chars)
- [ ] `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT` set in EAS Secrets
- [ ] `RECAPTCHA_SITE_KEY` set
- [ ] `FIREBASE_*` env vars set
- [ ] `npm run validate` green locally
- [ ] `npm audit` has no high/critical (only low transitive is acceptable)
- [ ] `npx tsc --noEmit` clean
- [ ] Firestore rules deployed: `firebase deploy --only firestore:rules`
- [ ] Storage rules deployed: `firebase deploy --only storage`
- [ ] App Check enforcement ON in Firebase console (Firestore + Storage)

### iOS
- [ ] Apple ID / ASC App ID / Apple Team ID populated in `eas.json submit.production.ios`
- [ ] Screenshots uploaded (6.5", 5.5", iPad)
- [ ] Privacy nutrition labels match `ios.privacyManifests` in `app.config.ts`
- [ ] ATT prompt tested (if `analyticsEnabled=true`)
- [ ] Sign in with Apple configured (if any social login exists)

### Android
- [ ] Google Play service account JSON uploaded as EAS Secret and path referenced in `eas.json`
- [ ] Data Safety form matches `app.config.ts permissions`
- [ ] Content rating (IARC) submitted
- [ ] Adaptive icon renders on Android 13 themed icons

## Universal Links / App Links

Hosted at `https://dueit.app/.well-known/…`:

**`apple-app-site-association`** (no extension, `Content-Type: application/json`):

```json
{
  "applinks": {
    "details": [
      {
        "appIDs": ["APPLE_TEAM_ID.com.dueit.app"],
        "components": [
          { "/": "/invite/*" },
          { "/": "/task/*" }
        ]
      }
    ]
  }
}
```

**`assetlinks.json`**:

```json
[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "com.dueit.app",
      "sha256_cert_fingerprints": ["<SHA256 from google play signing>"]
    }
  }
]
```

Verify with:

```bash
curl -I https://dueit.app/.well-known/apple-app-site-association
# Should return 200 with Content-Type: application/json
```

## Known limitations

- **Web wide-screen layout**: Expo Router's `<Tabs />` always renders a
  bottom bar. On desktop viewports this looks mobile-ish. A proper fix
  means either swapping to `@react-navigation/drawer` behind a platform
  check, or running Next.js for the web build. Not planned before 1.1
  because Dueit's primary surface is mobile.
- **Tablet landscape**: `ResponsiveContainer` caps content width to 960px
  so the app no longer stretches. Full two-column layouts (master/detail
  on iPad) are a follow-up.
- **E2E on GitHub-hosted runners**: `reactivecircus/android-emulator-runner`
  wedges consistently on `ubuntu-latest` — the AVD boots but the Gradle
  build + Maestro step runs past the 50-min job timeout without output.
  Tried API 34 x86_64 then the recommended API 29 x86 + cached snapshot
  pattern; both hung. E2E is therefore gated behind `workflow_dispatch`
  in [.github/workflows/ci.yml](../.github/workflows/ci.yml). Real CI
  options when we want push-gate E2E back:

  | Option | Reliability | Effort | Cost |
  |---|---|---|---|
  | **Maestro Cloud** (`maestro cloud` CLI, maestro.mobile.dev) | ⭐⭐⭐⭐⭐ | 1h | ~$0 free tier / ~$79+/mo team |
  | **macOS runner + iOS Simulator** (Maestro supports iOS) | ⭐⭐⭐⭐ | 2h | 10× minute cost |
  | **Self-hosted runner** with stable Android emulator | ⭐⭐⭐⭐ | 4h + ongoing | VM cost |
  | **Firebase Test Lab + Espresso refactor** | ⭐⭐⭐ | weeks | free tier |
  | Keep current: local `npm run e2e` only | ⭐⭐ | 0 | 0 |

  Recommendation: **Maestro Cloud** on the free tier (100 flows/month
  is enough for a nightly run) is the cheapest path to a reliable
  push-gated E2E. Budget: one afternoon of setup.

## OTA rollback

```bash
# List recent updates
eas update:list --channel production --limit 10

# Republish an older known-good update
eas update:republish --group <group-id>
```

## Canary (staged rollout)

EAS Update v2 branches can model this. Quick recipe:

```bash
# Push to a canary branch; only 5% of users see it via branch rollout
eas channel:edit production --branch canary --rollout 0.05

# After metrics look OK:
eas channel:edit production --branch canary --rollout 1.0
```

## Incident response

1. Identify scope from Sentry release health.
2. If JS-only: `eas update:republish` to a known-good group.
3. If native: pull the version from App Store Connect / Play Console, ship a hotfix via `patch` bump.
4. If a secret was leaked (pepper, API key): rotate immediately and force all sessions to sign out via `securityBulletin` doc in Firestore + custom claim invalidation.
