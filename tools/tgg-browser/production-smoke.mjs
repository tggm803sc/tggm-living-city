import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const baseUrl = (process.env.TGG_LIVING_CITY_BASE_URL || "https://tgg-world-living-city-zymq5w.freebuff.site").replace(/\/$/, "");
const routes = ["/", "/hub", "/world", "/play", "/builder", "/studio", "/forge", "/vault", "/garage", "/career", "/settings", "/arg", "/watch"];
const failures = [];
const results = [];
const startedAt = new Date().toISOString();
const browser = await chromium.launch({ headless: true });
const origin = new URL(baseUrl).origin;

async function checkRoute(route, viewport) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: viewport.width < 700 ? 2 : 1, isMobile: viewport.width < 700, hasTouch: viewport.width < 700 });
  const page = await context.newPage();
  const pageErrors = [];
  const failedRequests = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("requestfailed", request => {
    if (new URL(request.url()).origin === origin) failedRequests.push({ url: request.url(), error: request.failure()?.errorText || "request failed" });
  });
  const started = Date.now();
  let status = null;
  let title = "";
  let bodyText = "";
  let navigationError = null;
  try {
    const response = await page.goto(baseUrl + route, { waitUntil: "domcontentloaded", timeout: 45000 });
    status = response?.status() ?? null;
    await page.waitForTimeout(900);
    title = await page.title();
    bodyText = (await page.locator("body").innerText().catch(() => "")).trim().slice(0, 500);
  } catch (error) {
    navigationError = error.message;
  }
  const result = {
    route,
    viewport: viewport.width + "x" + viewport.height,
    status,
    title,
    bodyText,
    pageErrors,
    failedRequests,
    navigationError,
    durationMs: Date.now() - started
  };
  result.ok = !navigationError && status !== null && status >= 200 && status < 400 && Boolean(bodyText) && pageErrors.length === 0 && failedRequests.length === 0;
  results.push(result);
  if (navigationError) failures.push(route + " navigation: " + navigationError);
  if (status === null || status < 200 || status >= 400) failures.push(route + " HTTP status: " + status);
  if (!bodyText) failures.push(route + " rendered an empty body");
  for (const error of pageErrors) failures.push(route + " page error: " + error);
  for (const request of failedRequests) failures.push(route + " same-origin request failed: " + request.url + " (" + request.error + ")");
  await context.close();
}

try {
  for (const route of routes) await checkRoute(route, { width: 1440, height: 900 });
  await checkRoute("/play", { width: 390, height: 844 });
} finally {
  await browser.close();
}

const report = {
  suite: "TGG Living City production browser smoke",
  baseUrl,
  startedAt,
  completedAt: new Date().toISOString(),
  routeCount: routes.length,
  checks: results.length,
  passed: results.filter(result => result.ok).length,
  failed: failures.length,
  failures,
  results
};
const output = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../artifacts/living-city-smoke.json");
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ suite: report.suite, baseUrl, checks: report.checks, failed: report.failed, failures }, null, 2));
if (failures.length) process.exitCode = 1;
