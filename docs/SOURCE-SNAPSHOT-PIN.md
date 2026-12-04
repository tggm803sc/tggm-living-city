# Living City source snapshot pin

The Pages build consumes the immutable GitHub Release asset
`tgg-world-source-f1ee213.zip` from `tggm803sc/tggm`.

- Release: https://github.com/tggm803sc/tggm/releases/tag/untagged-343ec42cecb61949dfb4
- Source snapshot: `f1ee213`
- Archive size: 59,020,237 bytes
- Asset ID: `819139626`
- SHA-256: `91d2cec281108fa6c4f6144faaaa1ad1a973005dc07c408e4901157d30632b37`

**Release publication is a prerequisite:** GitHub's API currently marks this
release as a draft. Draft release assets are not downloadable by the
Living City repository's workflow token (the cross-repository asset request
returns HTTP 403). Publish this exact release in `tggm803sc/tggm` before
running the Pages build. The workflow uses the release's actual immutable
browser-download URL after publication; it does not need a personal token or
new API key.

The workflow verifies the archive SHA-256 before extraction, then runs the
lockfile install, full test suite, production build, full asset and license
inventory gate, and the Pages bundle verifier. Pull requests run the build and
verification stages but do not deploy. Only a successful push to `main` or
an explicit workflow dispatch can publish.

The measured inventory generator does not invent asset sizes. It reads each
file's actual byte count and requires a source/license/evidence record for
every character GLB. The Cesium Man attribution requirement is carried into
the generated license manifest and remains a release-credit obligation.

The archive is pinned by its exact release URL, asset ID and SHA-256 rather
than fetched from a moving branch. To update the source, publish a new
immutable release asset, review its source and licensing, then update the URL,
asset ID and checksum here and in the workflow.
