import fs from 'node:fs';
import path from 'node:path';

const roots = ['src/world/assets', 'public/assets'];
const files = [];

function walk(directory) {
  if (!fs.existsSync(directory)) return;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const absolute = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Symlink is not allowed in release assets: ${absolute}`);
    if (entry.isDirectory()) walk(absolute);
    else if (entry.isFile()) {
      const relative = absolute.split(path.sep).join('/');
      const extension = path.extname(relative).toLowerCase();
      let kind = 'other';
      if (relative.startsWith('src/world/assets/characters/') && extension === '.glb') kind = 'character-model';
      else if (extension === '.hdr') kind = 'hdr-sky';
      else if (extension === '.glb' || extension === '.gltf') kind = 'world-pack';
      else if (['.png', '.jpg', '.jpeg', '.webp', '.tif', '.tiff'].includes(extension) && (relative.includes('/textures/') || relative.startsWith('src/world/assets/2026/'))) kind = 'texture-map';
      files.push({ path: relative, bytes: fs.statSync(absolute).size, kind });
    }
  }
}

for (const root of roots) walk(root);
files.sort((a, b) => a.path.localeCompare(b.path));

const characterFiles = files.filter((file) => file.kind === 'character-model').map((file) => file.path);
const licenseRecords = [
  { path: 'src/world/assets/characters/cesium-man.glb', source: 'Khronos Group glTF Sample Assets — Cesium Man', license: 'CC-BY-4.0', evidence: 'src/world/assets/characters/LICENSE.md#cesium-man', attribution: 'Cesium Man, © Cesium; distributed by the Khronos Group as a glTF sample asset. Credit Cesium in the product credits.' },
  { path: 'src/world/assets/characters/quaternius-hero.glb', source: 'Quaternius Universal Base Characters and Universal Animation Library 1 + 2; merged via NafisRayan/Animate-Rigged-Humanoid-No-Blender', license: 'CC0-1.0', evidence: 'src/world/assets/characters/LICENSE.md#quaternius-hero' },
  { path: 'src/world/assets/characters/cast/male-suit.glb', source: 'Quaternius Ultimate Modular Men Pack; conversion via Ducz.CharacterCreator', license: 'CC0-1.0', evidence: 'src/world/assets/characters/LICENSE.md#cast-outfits' },
  { path: 'src/world/assets/characters/cast/female-suit.glb', source: 'Quaternius Ultimate Modular Women Pack; conversion via Ducz.CharacterCreator', license: 'CC0-1.0', evidence: 'src/world/assets/characters/LICENSE.md#cast-outfits' },
  { path: 'src/world/assets/characters/cast/male-hoodie.glb', source: 'Quaternius Ultimate Modular Men Pack; conversion via Ducz.CharacterCreator', license: 'CC0-1.0', evidence: 'src/world/assets/characters/LICENSE.md#cast-outfits' },
  { path: 'src/world/assets/characters/cast/female-punk.glb', source: 'Quaternius Ultimate Modular Women Pack; conversion via Ducz.CharacterCreator', license: 'CC0-1.0', evidence: 'src/world/assets/characters/LICENSE.md#cast-outfits' },
  { path: 'src/world/assets/characters/cast/cast-clips.glb', source: 'Quaternius Universal Animation Library 1 + 2', license: 'CC0-1.0', evidence: 'src/world/assets/characters/LICENSE.md#cast-outfits' },
  { path: 'src/world/assets/characters/identity/casual-man-rigged.glb', source: 'Grab3D — Casual Man rigged variant; downloaded licence and manifest retained beside asset', license: 'CC0-1.0', evidence: 'src/world/assets/characters/identity/LICENSE.txt;src/world/assets/characters/identity/manifest.json;src/world/assets/characters/LICENSE.md#player-identity' },
];

const actual = new Set(characterFiles);
for (const record of licenseRecords) {
  if (!actual.has(record.path)) throw new Error(`Licensed character is missing from asset inventory: ${record.path}`);
  for (const evidence of record.evidence.split(';')) {
    const evidencePath = evidence.split('#')[0];
    if (!fs.existsSync(evidencePath)) throw new Error(`License evidence file is missing: ${evidencePath}`);
  }
}
if (licenseRecords.length !== characterFiles.length) {
  throw new Error(`Character license records (${licenseRecords.length}) do not match character models (${characterFiles.length}).`);
}

const totalBytes = files.reduce((sum, file) => sum + file.bytes, 0);
if (totalBytes < 60_000_000) throw new Error(`Asset inventory is only ${totalBytes} bytes; full release requires at least 60,000,000.`);
for (const kind of ['character-model', 'world-pack', 'texture-map', 'hdr-sky']) {
  if (!files.some((file) => file.kind === kind)) throw new Error(`Asset inventory is missing required kind: ${kind}`);
}

fs.mkdirSync('licenses', { recursive: true });
fs.writeFileSync('licenses/assets.json', `${JSON.stringify({ schemaVersion: 1, assets: licenseRecords }, null, 2)}\\n`);
fs.writeFileSync('living-city.release.json', `${JSON.stringify({
  schemaVersion: 1,
  releaseProfile: 'full',
  sourceSnapshot: 'tgg-world-source-f1ee213',
  sourceArchiveSha256: '91d2cec281108fa6c4f6144faaaa1ad1a973005dc07c408e4901157d30632b37',
  licenseManifest: 'licenses/assets.json',
  files,
}, null, 2)}\\n`);
console.log(`Generated full asset manifest: ${files.length} files, ${totalBytes.toLocaleString()} bytes; ${characterFiles.length} character models have source/license evidence.`);
