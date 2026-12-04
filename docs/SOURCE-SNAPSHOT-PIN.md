# Living City source snapshot pin

The Pages build downloads the complete immutable GitHub Release asset from
`tggm803sc/tggm`.

- Release: https://github.com/tggm803sc/tggm/releases/tag/tgg-world-source-f1ee213
- Source commit: `f1ee2131216b649b8375628a8ca5af04e4add41f`
- Archive: `tgg-world-source-f1ee213.zip`
- Archive size: 59,020,237 bytes
- Asset ID: `819139626`
- SHA-256: `91d2cec281108fa6c4f6144faaaa1ad1a973005dc07c408e4901157d30632b37`

This is the full FreeBuff workspace source snapshot, not the smaller
Git-tracked-only archive. The release is published (not draft) and contains
the complete application source, tests, documentation and world assets.

The Pages workflow verifies the archive SHA-256 before extraction, applies the
TGG product overlay, installs the locked dependencies, generates measured
asset/license manifests, runs the complete test suite, builds production,
and verifies the full asset inventory, licensing evidence and Pages bundle.
Pull requests run verification but do not deploy. Only a successful push to
`main` or explicit workflow dispatch can publish.

The release manifest must measure the actual source asset bytes. The
60,000,000-byte minimum is retained; do not lower it to make an incomplete
source package pass. Every character GLB requires source/license/evidence,
and the Cesium Man attribution requirement remains a release-credit obligation.

To update the source, publish a new immutable release asset from a reviewed
full-workspace export, then update both the URL and checksum here and in the
workflow.
