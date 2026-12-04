# Living City source snapshot pin

The Pages build downloads the current complete Living City source archive
from the immutable GitHub Release in `tggm803sc/tggm`.

- Release: https://github.com/tggm803sc/tggm/releases/tag/tgg-living-city-source-console-menu-2027
- Current game source branch: `tgg-world/living-city-cameras`
- Current game source commit: `737e8a38723682b53b30357d5be4b7136df8ba79`
- Archive: `tgg-world-source-console-menu-2027.zip`
- Archive size: 59,204,359 bytes
- Asset ID: `833480743`
- SHA-256: `e26b7cb15c188f8cfcba36af0fe640c810063c215ba9242f9766166fa0912837`

This combined archive overlays the current reviewed game code on the original
complete production workspace and preserves its full binary asset payload.
It includes:
- Eight-mode vehicle camera and current driving view controls.
- Current avatar and wardrobe pipeline.
- Story Universe revision 1.1 and postgame expansion.
- District and venue updates.
- 2027 console-style title screen with cinematic Meridian skyline, World
  Services panel, and collapsible story/missions selector.

The asset census treats committed counts as minimum floors, as documented:
additional delivered assets are allowed, while the build must still ship at
least every asset present in its source tree. The full asset inventory and
license gates remain enabled.

The Pages workflow verifies the archive SHA-256 before extraction, applies
the TGG product overlay, installs locked dependencies, generates measured
asset/license manifests, runs the complete automated test suite, builds
production, and verifies the full asset inventory, licensing evidence and
Pages bundle. Pull requests run verification but do not deploy. Only a
successful push to `main` or explicit workflow dispatch can publish.

The 60,000,000-byte asset gate remains unchanged. Every character GLB still
requires source/license/evidence, and the Cesium Man attribution requirement
remains a release-credit obligation.
