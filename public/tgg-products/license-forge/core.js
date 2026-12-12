export const DEMO_ASSETS = [{
  id: 'cesium-man-known-record', fileName: 'cesium-man.glb', bytes: null, sha256: '',
  source: 'Cesium · distributed by the Khronos Group glTF Sample Assets', license: 'CC-BY-4.0',
  attributionRequired: true,
  creditText: 'Cesium Man, © Cesium. Distributed by the Khronos Group as a glTF sample asset.',
  sourceUrl: 'https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CesiumMan',
  notes: 'Known provenance record from the TGG character asset license file. Re-select the local GLB to calculate its fingerprint.',
  example: true
}];

export function isRecordComplete(record) {
  return Boolean(String(record.source || '').trim() && String(record.license || '').trim()
    && (!record.attributionRequired || String(record.creditText || '').trim()));
}

export function buildCredits(records) {
  const rows = records.filter((record) => record.attributionRequired && String(record.creditText || '').trim());
  if (!rows.length) return '# TGG Product Credits\n\nNo attribution-required assets are currently recorded. Verify every asset license before release.\n';
  const lines = ['# TGG Product Credits', '', 'The following third-party assets require attribution:', ''];
  for (const record of rows) {
    lines.push('## ' + (record.fileName || record.name || 'Untitled asset'), '', String(record.creditText).trim());
    if (record.sourceUrl) lines.push('Source: ' + record.sourceUrl);
    lines.push('License: ' + (record.license || 'Unspecified'), '');
  }
  lines.push('TGG original assets and code remain the property of their respective TGG creators unless a separate license is stated.');
  return lines.join('\n') + '\n';
}

export function buildManifest(records, createdAt = new Date().toISOString()) {
  return {
    schemaVersion: 1, product: 'TGG License Forge', createdAt,
    storage: 'local-first; file bytes are not included',
    assets: records.map((record) => ({
      fileName: record.fileName || record.name || 'Untitled asset',
      bytes: Number.isFinite(record.bytes) ? record.bytes : null,
      sha256: record.sha256 || null,
      source: String(record.source || '').trim(), license: String(record.license || '').trim(),
      attributionRequired: Boolean(record.attributionRequired),
      creditText: String(record.creditText || '').trim() || null,
      sourceUrl: String(record.sourceUrl || '').trim() || null,
      notes: String(record.notes || '').trim() || null, complete: isRecordComplete(record)
    }))
  };
}

export async function fileToRecord(file, cryptoApi = globalThis.crypto) {
  let sha256 = '';
  if (cryptoApi?.subtle?.digest && file?.arrayBuffer) {
    const digest = await cryptoApi.subtle.digest('SHA-256', await file.arrayBuffer());
    sha256 = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  }
  return {
    id: globalThis.crypto?.randomUUID?.() || ('asset-' + Date.now() + '-' + Math.random().toString(16).slice(2)),
    fileName: file.name, bytes: file.size, sha256, source: '', license: '',
    attributionRequired: false, creditText: '', sourceUrl: '', notes: '', example: false
  };
}