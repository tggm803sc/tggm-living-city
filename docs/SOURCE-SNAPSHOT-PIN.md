# Living City source snapshot pin

The Pages build downloads the current complete Living City source archive
from the immutable GitHub Release in `tggm803sc/tggm`.

- Release: https://github.com/tggm803sc/tggm/releases/tag/tgg-living-city-source-cinematic-intro-2027
- Current game source branch: `tgg-world/living-city-cameras`
- Current game source commit: `51676b6f3e04db4ebef711b21995d07ba64c80cf`
- Archive: `tgg-world-source-cinematic-intro-2027.zip`
- Archive size: 59,207,210 bytes
- Asset ID: `833539057`
- SHA-256: `2a3283930c1392c625fb23525f2131292de3ec2fff4fea65ba606363e5a0a490`

This combined archive overlays the current reviewed game code on the original
complete production workspace and preserves its full binary asset payload.
It includes:
- Eight-mode vehicle camera and current driving view controls.
- Current avatar and wardrobe pipeline.
- Story Universe revision 1.1 and postgame expansion.
- District and venue updates.
- 2027 console-style title screen with cinematic Meridian skyline, World
  Services panel, and collapsible story/missions selector.
- Skippable animated startup cinematic before the title menu or TV launch
  screen, with reduced-motion support.

The asset census treats committed counts as minimum floors, as documented:
additional delivered assets are allowed, while the build must still ship at
least every asset present in its source tree. The full asset inventory and
license gates remain enabled.

The Pages workflow verifies the archive SHA-256 before extraction, applies the
TGG product overlay, installs locked dependencies, generates measured
asset/license manifests, runs the complete automated test suite, builds
production, and verifies the full asset inventory, licensing evidence and
Pages bundle. Pull requests run verification but do not deploy. Only a
successful push to `main` or explicit workflow dispatch can publish.

The 60,000,000-byte asset gate remains unchanged. Every character GLB still
requires source/license/evidence, and the Cesium Man attribution requirement
remains a release-credit obligation.
