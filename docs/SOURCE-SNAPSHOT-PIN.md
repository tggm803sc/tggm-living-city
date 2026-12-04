# Living City source snapshot pin

The Pages build downloads the complete immutable source archive from
`tggm803sc/tggm`.

- Release: https://github.com/tggm803sc/tggm/releases/tag/tgg-world-source-f1ee213
- Source commit: `f1ee2131216b649b8375628a8ca5af04e4add41f`
- Archive: `tgg-world-source-f1ee213.zip`
- Archive size: 59,020,237 bytes
- Asset ID: `819139626`
- SHA-256: `91d2cec281108fa6c4f6144faaaa1ad1a973005dc07c408e4901157d30632b37`

This is the original full source snapshot asset, now published (not draft).
It was generated from the pinned source commit and contains the full asset
package required by the Living City release contract. A separate smaller
Git-archive export was tested but intentionally is not used because it does
not meet the full asset inventory threshold.

The deployment workflow verifies the archive checksum before extraction,
then applies the TGG product overlay, installs locked dependencies, generates
measured asset/license manifests, runs the complete test suite, builds
production, and verifies the full asset inventory, licensing evidence and
Pages bundle. Pull requests run verification but do not deploy. Only a
successful push to `main` or explicit workflow dispatch can publish.

The inventory generator measures actual file sizes and requires source,
license and evidence for every character GLB. The Cesium Man attribution
requirement remains a release-credit obligation.

To update the source, publish a new immutable full snapshot, then update the
release URL and checksum here and in the workflow.
