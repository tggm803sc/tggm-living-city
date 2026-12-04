# Living City source snapshot pin

The Pages build downloads the complete immutable Living City source archive
from the GitHub Release in `tggm803sc/tggm`.

- Release: https://github.com/tggm803sc/tggm/releases/tag/tgg-living-city-source-24448-complete
- Current game source branch: `tgg-world/living-city-cameras`
- Current game source commit: `24448fff0f442006dcda121c67c2b38f1ba23b85`
- Archive: `tgg-world-source-24448-complete.zip`
- Archive size: 59,201,768 bytes
- Asset ID: `833364300`
- SHA-256: `ce6ec7e0922ed4fa4440d9619e00a638e3f9f91c11d3e04a594141a62d2a8e9a`

This combined archive overlays the current reviewed game code on the original
complete production workspace and preserves its verified binary asset
payload. The 59 tracked paths under the two asset roots have identical Git
blob hashes between the snapshots, so the source overlay does not replace
those production models or textures with smaller copies.

Included code upgrades:
- Eight-mode driving camera.
- Current character/avatar appearance and wardrobe pipeline.
- Story Universe revision 1.1 and postgame story expansion.
- Current district and venue content.

The Pages workflow verifies the archive SHA-256 before extraction, applies
the TGG product overlay, installs locked dependencies, generates measured
asset/license manifests, runs the complete automated test suite, builds
production, and verifies the full asset inventory, licensing evidence and
Pages bundle. Pull requests run verification but do not deploy. Only a
successful push to `main` or explicit workflow dispatch can publish.

The 60,000,000-byte asset gate remains unchanged. Every character GLB still
requires source/license/evidence, and the Cesium Man attribution requirement
remains a release-credit obligation.
