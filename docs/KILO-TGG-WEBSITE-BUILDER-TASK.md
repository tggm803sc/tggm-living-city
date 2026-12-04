# Kilo execution brief — build TGG World Living City in TGG Website Builder

**Status:** implementation task / not yet executed  
**Target site:** https://tgg-world-living-city-zymq5w.freebuff.site/  
**Target authoring surface:** the existing TGG Website Builder in the connected FreeBuff workspace  
**Source snapshot:** `tgg-world-source-39344af.zip` (SHA-256 `58cc77aebf578bdff4bef9c7e53cfa411b8bf0d8f2a3bfccaabad36cf933a18b`)  
**Optional full archive:** `tgg-world-39344af.zip` (SHA-256 `1aec49f655f6798590bc45186cadd01e0e1716d628c0a5a883ba47cfe4bf784b`)

## Objective

Build and publish the Living City experience through the TGG Website Builder. Do not make the GitHub Pages import the first step and do not block on importing the ZIP into the legacy browser-game repository. Use the TGG Website Builder as the authoring and publishing workflow, while keeping a clean export/source handoff for GitHub.

## Guardrails

1. Work in the existing TGG Website Builder workspace/project if it exists. Do not create a duplicate builder, duplicate TGG OS front door, or a second Living City identity.
2. Treat the current target URL as the existing product/reference to improve. Inspect it before changing anything; preserve useful working routes, data, and visual identity.
3. Keep product boundaries intact:
   - Unreal TGG World remains the main Unreal game.
   - Living City is the browser-native city/world experience built through the TGG Website Builder.
   - TGG Graphics Studio remains a separate asset-creation and optimization tool.
   - World Lab remains tooling, not the player-facing game.
4. Use the source archive above if it is available in the Kilo/FreeBuff workspace. Verify its SHA-256 before extraction. Do not ask the user to rebuild or repackage it.
5. Do not copy illustrative asset sizes, fake license evidence, or placeholder models into a production release. Preserve the fail-closed release policy documented in the Living City repository.
6. Never overwrite or remove working production routes before the replacement is tested. Build a staging/preview version first, then publish only after checks pass.
7. Do not expose secrets in source, logs, browser storage, or generated handoff files.

## Build scope

- Create/adapt the Living City website in the TGG Website Builder, mobile-first and responsive, with desktop/PC support.
- Retain the required application entry points where applicable: `world.html`, `play.html`, `hub.html`, `graphics.html`, `builder.html`, `projectforge.html`, `workbench.html`, `forge.html`, `engineering.html`, `specialists.html`, `identity.html`, and `cloud.html`. Map these to builder routes if the builder uses a different routing model; do not silently drop functionality.
- Bring across the working Living City browser experience and TGG production tooling as appropriate, without merging Unreal runtime code or the separate Graphics Studio into the same app.
- Preserve game state, player identity, save compatibility, mission progression, and the existing Chapter 6/7/8 progression where those systems are part of the imported source.
- Ensure navigation, loading/error states, responsive layouts, and route fallbacks work.
- Make asset handling explicit: identify missing source assets, licensing, size, and runtime use; do not invent or substitute without recording the change.
- Add a reliable export/backup path from the TGG Website Builder project to a versioned source snapshot suitable for GitHub review.

## Verification gates

Before publishing:
1. Confirm the source archive checksum if available; otherwise record exactly which workspace source was used.
2. Run the builder's production build and available tests.
3. Check every required route on desktop and a 390px mobile viewport.
4. Verify the primary Living City experience loads and navigation is functional.
5. Verify player save/load and mission progression if included in this build.
6. Check browser console/network errors and broken assets.
7. Confirm accessibility basics: keyboard focus, labels, contrast, and touch targets.
8. Record the exact build/release identifier, source revision, and test results.
9. Deploy to the existing target URL only after all gates pass; retain a rollback point for the previous live build.

## Required completion report

Return:
- TGG Website Builder project identifier/name and the exact workspace used.
- Source archive checksum and whether it matched.
- Routes/features implemented and any intentionally deferred items.
- Build/test results with counts and failures.
- Desktop/mobile verification evidence.
- Deployment result and exact live URL.
- Rollback checkpoint identifier.
- GitHub source/export location and commit/branch, if a source export was created.

Do not report completion until the live deployment is checked. If the TGG Website Builder workspace or archive is not accessible, stop and report the exact access blocker rather than pretending the build was made.
