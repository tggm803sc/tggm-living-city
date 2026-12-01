import test from 'node:test';
import assert from 'node:assert/strict';
import { DEMO_ASSETS, buildCredits, buildManifest, isRecordComplete } from '../public/tgg-products/license-forge/core.js';

test('demo record preserves the Cesium CC-BY attribution', () => {
  const record = DEMO_ASSETS[0];
  assert.equal(record.license, 'CC-BY-4.0');
  assert.equal(record.attributionRequired, true);
  assert.match(record.creditText, /Cesium/);
  assert.equal(isRecordComplete(record), true);
});

test('release credits include only attribution-required records', () => {
  const credits = buildCredits([DEMO_ASSETS[0], { fileName: 'tgg-original.glb', attributionRequired: false, creditText: '', license: 'TGG Original' }]);
  assert.match(credits, /Cesium Man/);
  assert.match(credits, /CC-BY-4.0/);
  assert.doesNotMatch(credits, /tgg-original\.glb/);
});

test('missing source, license or required credit leaves a record incomplete', () => {
  assert.equal(isRecordComplete({ source: '', license: 'CC0-1.0', attributionRequired: false }), false);
  assert.equal(isRecordComplete({ source: 'Artist', license: '', attributionRequired: false }), false);
  assert.equal(isRecordComplete({ source: 'Artist', license: 'CC-BY-4.0', attributionRequired: true, creditText: '' }), false);
});

test('manifest exports provenance and completeness without file bytes', () => {
  const manifest = buildManifest([DEMO_ASSETS[0]], '2026-12-01T00:00:00.000Z');
  assert.equal(manifest.product, 'TGG License Forge');
  assert.equal(manifest.assets[0].fileName, 'cesium-man.glb');
  assert.equal(manifest.assets[0].bytes, null);
  assert.equal(manifest.assets[0].complete, true);
  assert.match(manifest.assets[0].creditText, /Cesium/);
});