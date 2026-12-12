import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

// This is the previously tested public host. Never substitute an authenticated URL.
const publicOrigin = 'https://tgg-world-living-city-zymq5w.freebuff.site';
export const routes = Object.freeze({
  '/': ['TGG Creative Universe', /CREATE\s*·\s*SCAN\s*·\s*ANIMATE\s*·\s*DIRECT/i],
  '/hub': ['tgg-hub', /^(?:TGG |Living City )?Hub$/i, true],
  '/world': ['TGG World', /A TGG CREATIVE UNIVERSE PRODUCTION/i],
  '/play': ['TGG World — Full Screen', /A TGG CREATIVE UNIVERSE PRODUCTION/i],
  '/builder': ['TGG Auto Builder — 3D / 4D creation engine', /Idea in\.\s*Working project out\./i],
  '/studio': ['tgg-studio', /^(?:TGG |Living City )?Studio$/i, true],
  '/forge': ['TGG 3D Forge · Creative Universe', /3D Forge/i],
  '/vault': ['tgg-vault', /^(?:TGG |The )?Vault$/i, true],
  '/garage': ['tgg-garage', /^(?:TGG |Living City )?Garage$/i, true],
  '/career': ['tgg-career', /^(?:TGG |Living City )?Career$/i, true],
  '/settings': ['tgg-settings', /^(?:TGG |Living City )?Settings$/i, true],
  '/arg': ['tgg-arg', /^(?:TGG |Living City )?ARG$/i, true],
  '/watch': ['tgg-watch', /^(?:TGG |Living City )?Watch$/i, true],
});
const resourceTypes = new Set(['document','stylesheet','script','image','media','font','xhr','fetch']);
const loginHeading = /^(?:(?:please )?(?:sign|log) in(?: to continue)?|authentication required)$/i;
const cleanPath = path => path.replace(/\/+$/, '') || '/';

export function validateTarget(raw, allowPublic = false) {
  let url;
  try { url = new URL(raw); } catch { throw Error('Invalid smoke target.'); }
  if (url.username || url.password || url.search || url.hash || url.pathname !== '/') throw Error('Invalid smoke target.');
  if (url.protocol === 'http:' && url.hostname === '127.0.0.1' && url.port) return url.origin;
  if (allowPublic && url.origin === publicOrigin) return publicOrigin;
  throw Error('Smoke target is not approved. Use an isolated loopback fixture or explicitly approved public target.');
}

async function inspectRoute(browser, origin, route, viewport, settleMs = 450) {
  const compact = viewport.width < 700;
  const context = await browser.newContext({ viewport, deviceScaleFactor: compact ? 2 : 1, isMobile: compact, hasTouch: compact });
  const page = await context.newPage();
  const counts = { pageErrors: 0, failedResources: 0 };
  // Never record errors, raw URLs, redirects, query strings, headers, title, or DOM text.
  page.on('pageerror', () => { counts.pageErrors++; });
  const sameOriginResource = request => {
    try { return resourceTypes.has(request.resourceType()) && new URL(request.url()).origin === origin; }
    catch { return false; }
  };
  page.on('requestfailed', request => { if (sameOriginResource(request)) counts.failedResources++; });
  page.on('response', response => { if (response.status() >= 400 && sameOriginResource(response.request())) counts.failedResources++; });
  // Chromium Fetch interception covers redirect hops, not just the initial route.
  let foreignDocument = false;
  const network = await context.newCDPSession(page);
  await network.send('Fetch.enable', { patterns: [{ resourceType:'Document', requestStage:'Request' }] });
  network.on('Fetch.requestPaused', ({ requestId, request }) => {
    let sameOrigin = false;
    try { sameOrigin = new URL(request.url).origin === origin; } catch {}
    if (!sameOrigin) foreignDocument = true;
    const method = sameOrigin ? 'Fetch.continueRequest' : 'Fetch.failRequest';
    const payload = sameOrigin ? { requestId } : { requestId, errorReason:'BlockedByClient' };
    network.send(method, payload).catch(() => {});
  });
  const started = Date.now();
  let status = null;
  const issues = new Set();
  try {
    const response = await page.goto(origin + route, { waitUntil: 'domcontentloaded', timeout: 15000 });
    status = response?.status() ?? null;
    await page.waitForTimeout(settleMs);
    const landed = new URL(page.url());
    if (landed.origin !== origin || cleanPath(landed.pathname) !== route || landed.search || landed.hash) issues.add('unexpected-destination');
    if (status === null || status < 200 || status >= 300) issues.add('bad-document-status');
    if (await page.getByRole('heading', { name: loginHeading }).first().isVisible() ||
        await page.locator('input[type=password]').first().isVisible()) issues.add('authentication-screen');
    const [identity, marker, requiresMarker] = routes[route];
    if (requiresMarker) {
      const declared = await page.locator('meta[name="tgg-route"]').first().getAttribute('content', { timeout: 400 }).catch(() => null);
      const heading = await page.getByRole('heading', { name: marker }).first().isVisible();
      if (declared !== identity || !heading) issues.add('unverified-route-identity');
    } else {
      const title = await page.title();
      const body = await page.locator('body').innerText({ timeout: 500 });
      if (title !== identity || !marker.test(body)) issues.add('unverified-route-identity');
    }
  } catch { issues.add('navigation-failed'); }
  finally { await context.close(); }
  if (foreignDocument) issues.add('unexpected-destination');
  if (counts.pageErrors) issues.add('page-error');
  if (counts.failedResources) issues.add('resource-error');
  return { route, viewport: viewport.width + 'x' + viewport.height, status, ok: issues.size === 0, issues: [...issues], ...counts, durationMs: Date.now() - started };
}

export async function runSmoke({ target, allowPublic = false } = {}) {
  const origin = validateTarget(target, allowPublic);
  const browser = await chromium.launch({ headless: true });
  const results = [];
  try {
    for (const route of Object.keys(routes)) await inspectRoute(browser,origin,route,{width:1440,height:900}).then(row=>results.push(row));
    results.push(await inspectRoute(browser,origin,'/play',{width:390,height:844}));
  } finally { await browser.close(); }
  const passed = results.filter(result=>result.ok).length;
  return { suite:'TGG Living City route identity smoke', target: origin === publicOrigin ? 'approved-public-legacy' : 'loopback-fixture',
    checks:results.length, passed, failed:results.length-passed, results };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const report = await runSmoke({ target:process.env.TGG_LIVING_CITY_BASE_URL, allowPublic:process.env.TGG_LIVING_CITY_ALLOW_PUBLIC === '1' });
    const output = fileURLToPath(new URL('../../artifacts/living-city-smoke.json',import.meta.url));
    await mkdir(dirname(output),{recursive:true});
    await writeFile(output,JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify({checks:report.checks, passed:report.passed, failed:report.failed}));
    if (report.failed) process.exitCode = 1;
  } catch {
    console.error('Living City smoke did not complete. Check the approved origin and local browser setup.');
    process.exitCode = 1;
  }
}
