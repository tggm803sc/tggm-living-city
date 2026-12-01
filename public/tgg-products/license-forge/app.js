import { DEMO_ASSETS, buildCredits, buildManifest, fileToRecord, isRecordComplete } from './core.js';
const STORAGE_KEY = 'tgg.license-forge.v1';
const $ = (selector) => document.querySelector(selector);
const root = $('#asset-list');
let records = loadRecords();
function loadRecords() {
  try { const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); return Array.isArray(stored) ? stored : DEMO_ASSETS.map((record) => ({ ...record })); }
  catch { return DEMO_ASSETS.map((record) => ({ ...record })); }
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(records)); }
  catch { toast('Browser storage unavailable. Export your manifest to keep a copy.'); }
}
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));
}
function bytesLabel(bytes) {
  if (!Number.isFinite(bytes)) return 'File not re-selected';
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}
function updateSummary() {
  const complete = records.filter(isRecordComplete).length;
  const attribution = records.filter((record) => record.attributionRequired).length;
  $('#metric-assets').textContent = String(records.length);
  $('#metric-attribution').textContent = String(attribution);
  $('#metric-gaps').textContent = String(records.length - complete);
  const ready = records.length > 0 && complete === records.length;
  $('#release-status').textContent = ready ? 'RECORDS COMPLETE' : 'REVIEW REQUIRED';
  $('#release-status').classList.toggle('ready', ready);
  $('#credits-preview').textContent = buildCredits(records);
}
function render() {
  root.innerHTML = records.map((record) => {
    const complete = isRecordComplete(record);
    const badge = record.example ? 'KNOWN SOURCE RECORD' : 'LOCAL ASSET RECORD';
    return '<article class="asset-card" data-card="' + esc(record.id) + '">' +
      '<div class="asset-top"><div><div class="asset-name">' + esc(record.fileName || 'Untitled asset') + '</div><div class="asset-meta">' + esc(bytesLabel(record.bytes)) + ' · ' + (record.sha256 ? 'SHA-256 fingerprint calculated' : 'Fingerprint pending') + '</div></div><span class="asset-tag">' + badge + '</span></div>' +
      '<div class="fields">' +
      '<div class="field"><label>ASSET NAME</label><input data-field="fileName" value="' + esc(record.fileName) + '" aria-label="Asset name"></div>' +
      '<div class="field"><label>SOURCE / CREATOR</label><input data-field="source" value="' + esc(record.source) + '" placeholder="Creator, studio or source URL"></div>' +
      '<div class="field"><label>LICENSE</label><input data-field="license" value="' + esc(record.license) + '" placeholder="e.g. CC0-1.0, CC-BY-4.0, TGG Original"></div>' +
      '<div class="field"><label>SOURCE URL</label><input data-field="sourceUrl" value="' + esc(record.sourceUrl) + '" placeholder="https://…"></div>' +
      '<div class="field full"><label>REQUIRED CREDIT TEXT</label><textarea data-field="creditText" placeholder="Exact attribution text to include in product credits">' + esc(record.creditText) + '</textarea></div>' +
      '<div class="field full"><label>INTERNAL NOTES</label><textarea data-field="notes" placeholder="Restrictions, changes, proof links or review notes">' + esc(record.notes) + '</textarea></div>' +
      '<label class="toggle-row"><input type="checkbox" data-field="attributionRequired" ' + (record.attributionRequired ? 'checked' : '') + '> <span class="toggle">THIS ASSET REQUIRES ATTRIBUTION IN THE RELEASE</span></label>' +
      '<div class="field full"><span class="fingerprint">SHA-256: ' + esc(record.sha256 || 'Not calculated — re-add the original file to fingerprint it.') + '</span></div></div>' +
      '<div class="card-actions"><span class="' + (complete ? 'complete' : 'incomplete') + '">' + (complete ? '✓ Provenance fields complete' : '⚠ Source, license or required credit is missing') + '</span><button class="remove" data-remove="' + esc(record.id) + '">Remove record</button></div></article>';
  }).join('');
  $('#empty-state').hidden = records.length > 0;
  updateSummary();
}
function toast(message) {
  const element = $('#toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => element.classList.remove('show'), 2200);
}
function download(name, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = name; link.click();
  URL.revokeObjectURL(url);
}
$('#asset-input').addEventListener('change', async (event) => {
  const files = [...(event.target.files || [])];
  if (!files.length) return;
  const button = $('label[for="asset-input"]');
  button.textContent = 'Fingerprinting…';
  try {
    const added = await Promise.all(files.map((file) => fileToRecord(file)));
    records.push(...added); persist(); render(); toast(added.length + ' asset record(s) added');
  } catch (error) { toast('Fingerprint failed: ' + error.message); }
  finally { button.textContent = '＋ Add assets'; event.target.value = ''; }
});
root.addEventListener('input', (event) => {
  const field = event.target.dataset.field;
  const card = event.target.closest('[data-card]');
  if (!field || !card || field === 'attributionRequired') return;
  const record = records.find((item) => item.id === card.dataset.card);
  if (!record) return;
  record[field] = event.target.value; persist(); updateSummary();
  const status = card.querySelector('.card-actions span');
  status.className = isRecordComplete(record) ? 'complete' : 'incomplete';
  status.textContent = isRecordComplete(record) ? '✓ Provenance fields complete' : '⚠ Source, license or required credit is missing';
});
root.addEventListener('change', (event) => {
  if (event.target.dataset.field !== 'attributionRequired') return;
  const card = event.target.closest('[data-card]');
  const record = records.find((item) => item.id === card?.dataset.card);
  if (!record) return;
  record.attributionRequired = event.target.checked; persist(); render();
});
root.addEventListener('click', (event) => {
  const id = event.target.dataset.remove;
  if (!id) return;
  records = records.filter((record) => record.id !== id); persist(); render();
});
$('#export-json').addEventListener('click', () => {
  download('tgg-asset-license-manifest.json', JSON.stringify(buildManifest(records), null, 2), 'application/json');
  toast('Manifest exported');
});
$('#export-md').addEventListener('click', () => {
  download('tgg-product-credits.md', buildCredits(records), 'text/markdown');
  toast('Credits file exported');
});
$('#copy-credits').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(buildCredits(records)); toast('Credits copied'); }
  catch { toast('Clipboard unavailable — download the Markdown file instead'); }
});
render();