# Living City source snapshot pin

The Pages build consumes the immutable GitHub Release asset
`tgg-world-source-f1ee213.zip` from `tggm803sc/tggm`.

- Release: https://github.com/tggm803sc/tggm/releases/tag/untagged-343ec42cecb61949dfb4
- Source snapshot: `f1ee213`
- Archive size: 59,020,237 bytes
- Asset API ID: `819139626`
- SHA-256: `91d2cec281108fa6c4f6144faaaa1ad1a973005dc07c408e4901157d30632b37`

The release currently has a draft-state marker in GitHub's API, so the
workflow downloads the exact asset through the authenticated GitHub Releases
asset endpoint using the workflow's read-only `GITHUB_TOKEN`. It does not
depend on an unauthenticated browser-download URL or a mutable branch.

The workflow verifies the checksum before extraction, then runs the lockfile
install, full test suite, production build, full asset and license inventory
gate, and the Pages bundle verifier. Pull requests run the build and
verification stages but do not deploy. Only a successful push to `main` or
an explicit workflow dispatch can publish.

The measured inventory generator does not invent asset sizes. It reads each
file's actual byte count and requires a source/license/evidence record for
every character GLB. The Cesium Man attribution requirement is carried into
the generated license manifest and remains a release-credit obligation.

The archive is pinned by asset ID and SHA-256 rather than fetched from a
moving branch. To update the source, publish a new immutable release asset,
review its source and licensing, then update both the asset ID and checksum
here and in the workflow.
