import fs from 'node:fs';

const indexPath = 'index.html';
const marker = '<!-- TGG_FIRST_PARTY_PRODUCT_DOCK -->';
const source = fs.readFileSync(indexPath, 'utf8');
if (!source.includes(marker)) {
  if (!source.includes('</body>')) throw new Error('index.html has no closing body tag; cannot add the TGG product dock safely.');
  const dock = `
  ${marker}
  <style>
    .tgg-product-dock{position:fixed;right:14px;bottom:14px;z-index:99999;display:flex;gap:7px;align-items:center;padding:6px;border:1px solid #31564f;border-radius:12px;background:#091310eF;box-shadow:0 8px 28px #0008;font:700 10px/1.2 system-ui,sans-serif}
    .tgg-product-dock a{display:block;padding:9px 11px;border-radius:7px;color:#dff8ef;text-decoration:none;background:#152722}
    .tgg-product-dock a:first-child{background:#73edc7;color:#06221b}
    .tgg-product-dock a:focus-visible{outline:2px solid white;outline-offset:2px}
    @media(max-width:520px){.tgg-product-dock{left:10px;right:10px;bottom:10px;justify-content:center}.tgg-product-dock a{flex:1;text-align:center;padding:10px 5px}}
  </style>
  <nav class="tgg-product-dock" aria-label="TGG first-party products">
    <a href="./tgg-products/license-forge/">TGG License Forge</a>
    <a href="./credits.html">Product credits</a>
  </nav>
  `;
  fs.writeFileSync(indexPath, source.replace('</body>', dock + '\\n</body>'));
}
console.log('TGG first-party product dock applied to index.html.');
