# Recovery record — Gate 9 dialogue deadlock

Provenance of the Living City source that lives in the FreeBuff workspace, and
the exact fix for the Gate 9 deadlock. This branch carries the fix hunk plus a
manifest. It does **not** carry the git objects; that limitation is recorded in
`commits.json` and below.

## Identity

| | |
| --- | --- |
| Recovered head | `13feb0e4543554ddb4314842d05f4ed68a4a647c` |
| Source branch | `recovery/tgg-graphics-studio-1deb130` |
| Engine commit | `cd91ce3222f84ec37add5b7bc4e4d213611a01e5` |
| Gate 9 fix | `b37552967caea410dd81ac9f453c333c7a8369d5` |
| Certified head | `fbbcb34b7074471cffe1b39a2d8e166b606e6477` |

## The fix

`src/world/game/session.js`, commit `b375529`, line 4657:

```js
// A cancelled call is not an answer. `start()` cancels the open dialogue
// when the player switches missions (the #debug hook does this), and the
// pending promise then resolves null; treating that as "deferred" would
// tear the live game down after the new scene had already loaded.
if (choice == null) return;
```

`hud.cancelDialogue?.()` in `start()` (line 4682) is the cancellation that used
to be read as a deferral.

## What is not in this repository

The complete history is a 43,257,382-byte git bundle, sha256
`56edab15071f71257b7c0a3cee9ef4064e590046505284d2a1e5eb19c85d14dd`. The GitHub
connector moves file contents, not git objects, and the bundle is far beyond a
single call's payload, so it could not be uploaded here. Nothing is lost; to
import the real history from a machine that holds the bundle:

```bash
git clone tgg-HEAD.bundle living-city
cd living-city && git log --oneline -5          # expect 13feb0e at the top
sha256sum ../tgg-HEAD.bundle                    # must match the digest above
git push https://github.com/tggm803sc/tggm-living-city.git \
  13feb0e4543554ddb4314842d05f4ed68a4a647c:refs/heads/recovery/tgg-graphics-studio-1deb130
```

The push is a fast-forward of a new branch. `main` is never rewritten.

## Applying the fix without the bundle

`recovery/gate9-fix.patch` is the real commit hunk from `b375529`. On a tree
whose `src/world/game/session.js` blob is `94b4399`:

```bash
git apply --check recovery/gate9-fix.patch && git apply recovery/gate9-fix.patch
```

## Verify this record

```bash
node recovery/verify.mjs
```

It checks the manifest, the three required commits, the bundle digest, the fix
hunk and the key-file digests. Pull requests run the same verifier.
