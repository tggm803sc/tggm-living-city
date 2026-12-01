import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const required = [
  'index.html',
  'credits.html',
  'tgg-products/license-forge/index.html',
  'tgg-products/license-forge/styles.css',
  'tgg-products/license-forge/app.js',
  'tgg-products/license-forge/core.js'
];
const missing = required.filter((file) => !fs.existsSync(path.join(dist, file)));
if (missing.length) throw new Error('TGG product overlay is incomplete: ' + missing.join(', '));
const home = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const credits = fs.readFileSync(path.join(dist, 'credits.html'), 'utf8');
const app = fs.readFileSync(path.join(dist, 'tgg-products/license-forge/app.js'), 'utf8');
if (!home.includes('TGG_FIRST_PARTY_PRODUCT_DOCK') || !home.includes('TGG License Forge')) throw new Error('Main studio does not link to the TGG first-party product.');
if (!credits.includes('Cesium Man, © Cesium') || !credits.includes('creativecommons.org/licenses/by/4.0')) throw new Error('Published credits page is missing the Cesium CC-BY-4.0 attribution.');
if (!app.includes('buildManifest') || !app.includes('buildCredits')) throw new Error('License Forge release export functions are missing.');
console.log('TGG product overlay verified: License Forge, credits page and studio entry links are present.');
