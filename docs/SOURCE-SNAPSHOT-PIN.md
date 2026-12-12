# Living City source snapshot pin

The Pages build downloads the complete Living City source archive from the
immutable GitHub Release in `tggm803sc/tggm`.

- Release: https://github.com/tggm803sc/tggm/releases/tag/tgg-living-city-source-avatar-fix-2027
- Current game source branch: `tgg-world/living-city-cameras`
- Avatar-fix source commit represented by the release: `2cbbfbd36bdb70b0ee0ab01c32944467a9fbeafc`
- Verified equivalent merged source commit: `4700fc596136425cb390c86b6f2b10973857212e`
- Archive: `tgg-world-source-avatar-fix-2027.zip`
- Archive size: 59,209,024 bytes
- Asset ID: `833782197`
- SHA-256: `981f478d22ba42856a1ca69b1f720d3d7401edc29e087ab47737988a648209db`

The release contains the complete production workspace and preserves the
original binary asset payload and licensing evidence. The authored character
loader and identity-library files in the release have the same Git blob hashes
as the reviewed merged avatar-fix source commit.

The Pages workflow verifies the archive SHA-256 before extraction, applies the
TGG product overlay, installs locked dependencies, generates measured
asset/license manifests, runs the complete automated test suite, builds
production, and verifies the full asset inventory, licensing evidence and
Pages bundle. Pull requests run verification but do not deploy. Only a
successful push to `main` or explicit workflow dispatch can publish.

The 60,000,000-byte asset gate remains unchanged. Every character GLB still
requires source/license/evidence, and the Cesium Man attribution requirement
remains a release-credit obligation.
