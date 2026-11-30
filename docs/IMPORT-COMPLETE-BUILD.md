# Import the complete Living City source and assets

The FreeBuff preview is a reduced distribution, not a source backup. It is capped at 10 MiB and explicitly omits licensed character models, world packs, most texture maps and HDR skies. Do not copy the preview bundle into this repository and call it the full release.

## Required handoff

1. Export the actual Vite project source from the FreeBuff project workspace, including all root HTML entry pages, `src/`, `public/`, configuration, package metadata and lockfile.
2. Export the complete canonical asset folders from the full build, not from the reduced preview.
3. Preserve original asset filenames and directory structure. Do not re-encode or recompress source assets during import.
4. Include the actual license/source evidence for each licensed character and other third-party asset in `licenses/assets.json`.
5. Generate `living-city.release.json` from the imported files. Record every required asset file with its exact relative path, measured byte count and kind (`character-model`, `world-pack`, `texture-map`, `hdr-sky`, or `other`).
6. Run `npm ci`, `npm run build`, then `node scripts/verify-living-city-release.mjs --dist dist`.
7. Review the GitHub Actions run and confirm the Pages deployment URL serves the complete site before promoting it.

## Verification rules

- All 12 linked application pages must exist in source and in `dist/`.
- Vite and Three.js must be declared dependencies.
- The source asset inventory and built output must each be at least 60,000,000 bytes.
- Character model, world pack, texture map and HDR sky asset families must all be present.
- Every character model must have a license record with source, license and evidence.
- The package lockfile must be committed for reproducible CI.

## Do not

- Treat a successful static HTML fetch as proof of gameplay or asset loading.
- Treat the 10 MiB FreeBuff preview as the full build.
- invent a license record, asset count, file size or test receipt.
- Deploy the current placeholder-only repository state.

The repository's Pages workflow is intentionally blocked until the real handoff is complete. This protects the canonical URL from being replaced by an empty site or an incomplete preview.
