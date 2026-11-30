# TGG World — Living City

Canonical deployment repository for the browser-native TGG World Living City application (Vite + Three.js).

## Release rule

**GitHub Pages must only publish the complete release, never the reduced FreeBuff preview bundle.** The preview intentionally omits licensed character models, world packs, most texture maps and the HDR sky set to fit its 10 MiB limit. The complete release described by the preview is approximately 65.5 MB.

The Pages workflow is fail-closed. It requires all application entry pages, a successful reproducible production build, and a full asset inventory with a verifiable license manifest. Reduced previews and placeholder asset records cannot pass the gate.

## Required application pages

- `world.html`, `play.html`
- `hub.html`, `graphics.html`
- `builder.html`, `projectforge.html`, `workbench.html`
- `forge.html`, `engineering.html`, `specialists.html`
- `identity.html`, `cloud.html`

## Full-release asset inventory

Add `living-city.release.json` at the repository root when importing the real full build:

```json
{
  "schemaVersion": 1,
  "releaseProfile": "full",
  "licenseManifest": "licenses/assets.json",
  "files": [
    { "path": "public/assets/character.glb", "kind": "character-model", "bytes": 13000000 },
    { "path": "public/assets/world-pack.bin", "kind": "world-pack", "bytes": 40000000 },
    { "path": "public/assets/material.png", "kind": "texture-map", "bytes": 1000000 },
    { "path": "public/assets/sky.hdr", "kind": "hdr-sky", "bytes": 1000000 }
  ]
}
```

Those paths and sizes are illustrative only, not claims about files already present. Replace them with the exact imported file paths and measured byte counts. The verifier measures the files, requires at least 60,000,000 bytes, requires all four asset families, and checks that each listed character model has source/license/evidence in the JSON license manifest. Never fabricate the inventory or license evidence.

The license manifest must have an `assets` array. Each licensed character model record must include `path`, `source`, `license`, and `evidence`.

## Local verification

```bash
npm ci
npm run build
node scripts/verify-living-city-release.mjs --dist dist
```

CI requires a committed `package-lock.json` and uses `npm ci`.

## Deployment

A successful push to `main` runs the Pages workflow and publishes `dist/` to:

https://tggm803sc.github.io/tggm-living-city/

Until the complete source and asset package are imported, the release gate intentionally fails and Pages remains unpublished.

## Product boundaries

- **Unreal TGG World** is the main Unreal game.
- **Living City** is the browser-native Three.js counterpart.
- **TGG Graphics Studio** is a separate asset-creation and optimization tool.

This repository owns only the Living City browser application and its deployment.
