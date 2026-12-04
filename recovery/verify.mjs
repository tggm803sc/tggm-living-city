#!/usr/bin/env node
// Verifies the recovery record offline: no network, no credentials.

import { readFileSync } from 'node:fs';

const root = new URL('./', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const manifest = JSON.parse(read('commits.json'));
const problems = [];

for (const prefix of ['cd91ce3', 'b375529', 'fbbcb34']) {
  if (!manifest.commits.some((commit) => commit.sha.startsWith(prefix))) problems.push(`missing commit ${prefix}`);
}
if (!/^[0-9a-f]{40}$/.test(manifest.head)) problems.push('head is not a full commit sha');
if (!/^[0-9a-f]{64}$/.test(manifest.bundle.sha256)) problems.push('bundle digest is missing');
if (manifest.bundle.bytes !== 43257382) problems.push('bundle size does not match the recorded bundle');
if (!Array.isArray(manifest.notTransferred) || manifest.notTransferred.length === 0) problems.push('what is missing is not recorded');

const patch = read('gate9-fix.patch');
if (!patch.startsWith('commit b375529')) problems.push('fix hunk is not from b375529');
if (!patch.includes('diff --git a/src/world/game/session.js')) problems.push('fix hunk does not touch session.js');
if (!patch.includes('if (choice == null) return;')) problems.push('fix hunk lacks the cancellation guard');
if (!patch.includes('A cancelled call is not an answer')) problems.push('fix hunk lacks the rationale');

const digests = read('KEY-FILES.sha256').trim().split('\n');
if (digests.length !== 4) problems.push(`expected four key-file digests, found ${digests.length}`);
for (const line of digests) {
  if (!/^[0-9a-f]{64} {2}\S+$/.test(line)) problems.push(`malformed digest line: ${line.slice(0, 24)}`);
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(JSON.stringify({ ok: true, commits: manifest.commits.length, head: manifest.head, bundle: manifest.bundle.sha256 }));
