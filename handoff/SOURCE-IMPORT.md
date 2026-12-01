# Importing the TGG World application into this repository

Status: integration branch created, application tree staged but not yet uploaded.
This file records the exact source, what the push-size diagnostic found, and how
the import is finished. `main` is untouched.

## The source of truth right now

- Branch `feat/tgg-world-freight-run` at `d2a18cca463790be3117138d444a5f9b4d4c2338`
  (tree `002264a0333b5cec5588d54fb228fb932d8f6106`), 999 tracked files, 58 MB
  (5.8 MB text, 39 MB binary assets).
- Carrier: `tgg-HEAD.bundle`, 41 MiB, sha256
  `b771a5890bd180d3490fad965f5a39a55a0bcd2709f45bdc57a8f225d782371a`.
  `git bundle verify` reports a complete history, and a clean bare clone of it
  lands on `d2a18cc` with `recovery/tgg-graphics-studio-1deb130` at `2ff4f79`.
- Chapters 1-8 are playable in that tree; 1,588 tests pass, `npm run build`
  exits 0, and Chapter 7 and Chapter 8 were played end to end in the browser.

## Push-size diagnostic (2026-12-01)

| Check | Result |
| --- | --- |
| `git count-objects -vH` | 150.67 MiB loose, 46.93 MiB packed |
| Largest blob in any reachable history | `src/world/assets/characters/identity/casual-man-rigged.glb`, 13.1 MB |
| Files over GitHub's 100 MB limit | 0 |
| Files over 50 MB | 0 |
| Git LFS | 3.4.1 installed, no files tracked by LFS |
| Bundle size | 41 MiB |
| Remote read (`git ls-remote origin`) | works; the repository is public |
| Remote write (`git push --dry-run`) | `fatal: could not read Username for 'https://github.com'` |

**Conclusion: the push does not fail on size.** It fails on authentication. The
workspace has no git credential helper and no token in its environment, so any
`git push` over HTTPS stops at the username prompt. No history rewrite, LFS
migration or file deletion is needed to get this repository onto GitHub.

## Staged plan

1. **Preserve** - the bundle, `SHA256SUMS` and `HEAD.sha` in this branch are the
   carrier. Branch refs inside the bundle are unchanged.
2. **Clean source** - build output, `node_modules` and `artifacts/` are already
   ignored by the project; the tracked tree is source and assets only.
3. **Upload in batches** - this branch. The GitHub app integration writes with
   the owner's own OAuth session, but it commits file content through the API,
   so a 58 MB tree is uploaded in batches (text first, binary assets last)
   rather than as one push.
4. **Restore history** - once a credential exists, one fetch imports the whole
   history from the bundle:

   ```
   git fetch tgg-HEAD.bundle 'refs/heads/*:refs/heads/tgg/*'
   git push origin tgg/feat/tgg-world-freight-run:refs/heads/feat/tgg-world-freight-run
   ```

5. **Verify** - compare `git rev-parse HEAD^{tree}` and the file count against
   the values above, then run `npm ci`, `npm test` and `npm run build` on the
   clone. A branch that renders on Pages without those passing is not the
   verified build.

## Boundaries

- Nothing is written to `tggm803sc/tggm`; its history is unrelated and stays so.
- No force push, no history rewrite, no deletion of commits or assets.
- The bundle remains the complete transfer until the fetch in step 4 runs.
