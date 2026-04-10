# ADR-001: Client-Side Encryption with Argon2id KDF

## Status
Accepted (2026-03)

## Context
Torg stores sensitive couple data (task descriptions, completion notes) in Firestore.
We need field-level encryption where both partners can encrypt/decrypt using a shared secret
(the invite code) without a server-side key exchange.

## Decision
- **Cipher**: AES-256-GCM (NIST approved, AEAD providing confidentiality + integrity)
- **KDF**: Argon2id with 4 iterations, 64 MiB memory, 1 parallelism thread
- **Salt**: Random 32-byte value per couple, stored on the couple Firestore document
- **Pepper**: Application-level constant from Expo config, concatenated before KDF
- **Key storage**: MMKV (native encrypted storage) keyed by coupleId
- **Envelope format**: JSON `{ v, iv, ct, tag }` with version tracking for migration
- **Key verifier**: HMAC-SHA256 of a known plaintext, stored on couple doc
- **Legacy support**: PBKDF2-SHA256 (v1) for backward compatibility with pre-Argon2 couples

## Consequences
### Positive
- Data encrypted at rest in Firestore — even if database is compromised, content is unreadable
- Both partners derive the same key independently (no key exchange needed)
- HMAC verifier prevents timing attacks (constant-time comparison)
- Graceful degradation: plaintext data (pre-migration) detected and returned as-is

### Negative
- Argon2id with 64 MiB memory may be slow on low-end devices (~500ms per derivation)
- Pepper in app config is extractable via APK reverse engineering
- Key derivation happens on-device, not server-side (no server attestation)

### Risks
- If invite code is leaked, attacker with Firestore access can derive the key
- Legacy PBKDF2 couples have weaker key derivation until migrated
- Mitigation: plan deprecation timeline for v1, enforce v2 on new couples
