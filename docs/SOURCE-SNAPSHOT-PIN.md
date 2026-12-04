# Living City source snapshot pin

The Pages build downloads the current reviewed Living City source archive
from the immutable GitHub Release in `tggm803sc/tggm`.

- Release: https://github.com/tggm803sc/tggm/releases/tag/tgg-living-city-source-24448
- Source branch: `tgg-world/living-city-cameras`
- Source commit: `24448fff0f442006dcda121c67c2b38f1ba23b85`
- Archive: `tgg-world-source-24448.zip`
- Archive size: 39,295,709 bytes
- Asset ID: `833346205`
- SHA-256: `56d3ea06ad408105cce76e3aa3430ed1c0db366dd246614485a0e708c8c3d83d`

This source snapshot includes the eight-mode driving camera, current
character/avatar appearance and wardrobe pipeline work, story-universe
revision 1.1, postgame story expansion, and updated district/venue content.
It is pinned to an immutable release asset rather than a moving branch.

The Pages workflow verifies the archive SHA-256 before extraction, applies the
TGG product overlay, installs locked dependencies, generates measured
asset/license manifests, runs the complete automated test suite, builds
production, and verifies the full asset inventory, licensing evidence and
Pages bundle. Pull requests run verification but do not deploy. Only a
successful push to `main` or explicit workflow dispatch can publish.

The 60,000,000-byte asset gate remains unchanged. Do not lower it to make an
incomplete source package pass. Every character GLB requires source/license/
evidence, and the Cesium Man attribution requirement remains a release-credit
obligation.
