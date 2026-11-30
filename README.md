# TGG World — Living City

Canonical deployment repository for the browser-native TGG World Living City application (Vite + Three.js).

## Release rule

**GitHub Pages must only publish the complete release, never the reduced FreeBuff preview bundle.** The preview intentionally omits licensed character models, world packs, most texture maps and the HDR sky set to fit its 10 MiB limit. The complete release described by the preview is approximately 65.5 MB.

The Pages workflow is deliberately fail-closed. It requires the complete application entry pages, a successful production build, and `living-city.release.json` describing the full asset inventory and the license manifest. Do not fabricate that manifest or lower the asset thresholds to make CI pass.

## Required application pages

- `world.html`, `play.html`
- `hub.html`, `graphics.html`
- `builder.html`, `projectforge.html`, `workbench.html`
- `forge.html`, `engineering.html`, `specialists.html`
- `identity.html`, `cloud.html`

## Full-release asset contract

Add `living-city.release.json` at the repository root when importing the real full build. It must contain:

```json
{
  "schemaVersion": 1,
  "releaseProfile": "full",
  "assetInventory": {
    "totalBytes": 65500000,
    "licensedCharacterModels": 1,
    "worldPacks": 1,
    "textureMaps": 1,
    "hdrSkySets": 1
  },
  "licenseManifest": "path/to/real-license-manifest.json"
}
```

The numbers above illustrate the shape only. Replace them with measured inventory counts and bytes from the actual imported files. The verifier requires at least 60,000,000 declared bytes, nonzero counts for all four required asset families, and an existing license manifest. It also checks that every listed asset file exists and that the measured total is not smaller than the declared total.

The license manifest must record the actual source/license for each licensed asset. Never claim an asset is licensed without evidence.

## Local verification

```bash
npm ci
npm run build
node scripts/verify-living-city-release.mjs --dist dist
```

If the source package does not include a lockfile, use `npm install` locally to create one, review it, and commit it; CI uses `npm ci`.

## Deployment

A successful push to `main` runs the Pages workflow and publishes `dist/` to:

https://tggm803sc.github.io/tggm-living-city/

The workflow does not deploy a reduced preview or substitute placeholder assets. Until the complete source and asset package are imported, the release gate is expected to fail and Pages must remain unpublished.

## Product boundaries

- **Unreal TGG World** is the main Unreal game.
- **Living City** is the browser-native Three.js counterpart.
- **TGG Graphics Studio** is a separate asset-creation and optimization tool.

This repository owns only the Living City browser application and its deployment.
