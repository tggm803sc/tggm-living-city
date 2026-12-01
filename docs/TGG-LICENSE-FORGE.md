# TGG License Forge v0.1

TGG License Forge is a first-party, local-first provenance and release-credit tool shipped with TGG Creative Universe.

## What it does

- Accepts local asset files selected by the user.
- Calculates SHA-256 fingerprints in the browser when Web Crypto is available.
- Stores provenance metadata in browser local storage.
- Tracks creator/source, license, attribution requirement, exact credit text and source URL.
- Exports a JSON asset manifest and Markdown credits file.
- Starts with the known Cesium Man CC-BY-4.0 record from the bundled character asset license.

## Boundaries

- Selected file bytes are read locally for hashing and are not uploaded.
- Only metadata and fingerprints are stored in browser local storage.
- This is not a legal opinion or automatic license classifier. A human must confirm each source and license.
- A generated manifest is evidence and workflow support; it does not itself grant redistribution rights.
- Clear browser storage or export the manifest to back up the local workspace.

## Route

/tgg-products/license-forge/

The official product credits page is /credits.html.
