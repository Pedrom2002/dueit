#!/usr/bin/env node
/**
 * SemVer bump helper for Dueit.
 *
 * Usage: node scripts/bump-version.mjs [patch|minor|major]
 *
 * - Updates `version` in package.json and app.json (if present).
 * - Writes a matching git tag `v<version>` (not pushed).
 * - Does NOT touch iOS buildNumber / Android versionCode — EAS `autoIncrement`
 *   handles that during the build.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { resolve } from 'node:path';

const root = resolve(new URL('.', import.meta.url).pathname, '..').replace(/^\//, '');
const pkgPath = resolve(root, 'package.json');
const appJsonPath = resolve(root, 'app.json');

const bump = process.argv[2] ?? 'patch';
if (!['patch', 'minor', 'major'].includes(bump)) {
  console.error(`Invalid bump type: ${bump}. Use patch, minor, or major.`);
  process.exit(1);
}

function readJson(p) {
  return JSON.parse(readFileSync(p, 'utf8'));
}

function writeJson(p, obj) {
  writeFileSync(p, JSON.stringify(obj, null, 2) + '\n');
}

function bumpSemver(version, type) {
  const [maj, min, pat] = version.split('.').map((n) => parseInt(n, 10));
  if ([maj, min, pat].some(Number.isNaN)) {
    throw new Error(`Cannot parse version: ${version}`);
  }
  if (type === 'major') return `${maj + 1}.0.0`;
  if (type === 'minor') return `${maj}.${min + 1}.0`;
  return `${maj}.${min}.${pat + 1}`;
}

const pkg = readJson(pkgPath);
const currentVersion = pkg.version;
const nextVersion = bumpSemver(currentVersion, bump);

console.log(`Bumping ${currentVersion} → ${nextVersion} (${bump})`);

pkg.version = nextVersion;
writeJson(pkgPath, pkg);

if (existsSync(appJsonPath)) {
  const appJson = readJson(appJsonPath);
  if (appJson.expo && typeof appJson.expo.version === 'string') {
    appJson.expo.version = nextVersion;
    writeJson(appJsonPath, appJson);
  }
}

try {
  execSync(`git add package.json app.json 2>/dev/null || true`, { stdio: 'inherit' });
  execSync(`git commit -m "chore: release v${nextVersion}"`, { stdio: 'inherit' });
  execSync(`git tag v${nextVersion}`, { stdio: 'inherit' });
  console.log(`\nCreated commit + tag v${nextVersion}. Push with: git push --follow-tags`);
} catch (err) {
  console.warn('\nGit commit/tag failed (maybe no changes or not a repo). Continuing.');
}
