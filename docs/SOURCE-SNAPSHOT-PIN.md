# Living City source snapshot pin

The Pages build downloads the current complete Living City source archive
from the immutable GitHub Release in `tggm803sc/tggm`.

- Release: https://github.com/tggm803sc/tggm/releases/tag/tgg-living-city-source-asset-census-fix
- Current game source branch: `tgg-world/living-city-cameras`
- Current game source commit: `e1f81a519a7ad776d1467579efe5af8cb49f0bc7`
- Archive: `tgg-world-source-asset-census-fix.zip`
- Archive size: 59,201,855 bytes
- Asset ID: `833425155`
- SHA-256: `4c78ffdd3d2135705534a4e35b4981e9f2dc21ddfd7a9718d1b53a2d45794702`

This combined archive overlays the reviewed current game code on the original
complete production workspace and preserves its binary asset payload. It
includes the eight-mode vehicle camera, current avatar/wardrobe pipeline,
Story Universe revision 1.1, postgame story expansion, district/venue updates,
and the corrected asset census test.

The asset census treats committed counts as minimum floors, as documented:
additional delivered assets are allowed, while the build must still ship at
least every asset present in the source tree. The complete asset inventory and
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
