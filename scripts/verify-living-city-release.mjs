import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const distArg = process.argv.indexOf("--dist");
const dist = distArg >= 0 ? path.resolve(root, process.argv[distArg + 1] || "dist") : path.join(root, "dist");
let failures = 0;
const fail = (message) => {
  failures++;
  console.error(`FAIL: ${message}`);
};
const requiredPages = [
  "index.html", "world.html", "play.html", "graphics.html",
  "builder.html", "projectforge.html", "workbench.html",
  "forge.html", "engineering.html", "specialists.html",
  "identity.html", "cloud.html"
];

for (const file of requiredPages) {
  if (!fs.existsSync(path.join(root, file))) fail(`missing source entry page: ${file}`);
  if (!fs.existsSync(path.join(dist, file))) fail(`missing built entry page: dist/${file}`);
}

const requiredProductFiles = [
  "credits.html",
  "tgg-products/license-forge/index.html",
  "tgg-products/license-forge/styles.css",
  "tgg-products/license-forge/app.js",
  "tgg-products/license-forge/core.js"
];
for (const file of requiredProductFiles) {
  if (!fs.existsSync(path.join(root, "public", file))) fail(`missing TGG product source file: public/${file}`);
  if (!fs.existsSync(path.join(dist, file))) fail(`missing built TGG product file: dist/${file}`);
}
const builtHome = path.join(dist, "index.html");
if (fs.existsSync(builtHome) && !fs.readFileSync(builtHome, "utf8").includes("TGG_FIRST_PARTY_PRODUCT_DOCK")) {
  fail("main studio entry is missing the TGG first-party product dock");
}

function directoryBytes(directory) {
  if (!fs.existsSync(directory)) return 0;
  let total = 0;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) total += directoryBytes(entryPath);
    else if (entry.isFile()) total += fs.statSync(entryPath).size;
  }
  return total;
}
const builtBytes = directoryBytes(dist);
if (builtBytes < 60_000_000) fail(`built dist/ output is only ${builtBytes} bytes; full visual asset package is not present in the deployable build`);

const packagePath = path.join(root, "package.json");
if (!fs.existsSync(packagePath)) {
  fail("package.json is missing");
} else {
  const pkg = JSON.parse(fs.readFileSync(packagePath, "utf8"));
  if (!pkg.scripts?.build) fail("package.json must define a production build script");
  const deps = { ...pkg.dependencies, ...pkg.devDependencies };
  if (!deps.vite || !deps.three) fail("Vite and Three.js must be declared dependencies");
}

const manifestPath = path.join(root, "living-city.release.json");
if (!fs.existsSync(manifestPath)) {
  fail("living-city.release.json is missing; full asset inventory has not been certified");
} else {
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  if (manifest.schemaVersion !== 1) fail("release manifest schemaVersion must be 1");
  if (manifest.releaseProfile !== "full") fail("releaseProfile must be full; reduced preview bundles cannot deploy");
  if (!Array.isArray(manifest.files) || manifest.files.length === 0) {
    fail("release manifest files[] must enumerate the actual full asset package");
  } else {
    let measuredBytes = 0;
    const kinds = new Set();
    const characterPaths = [];
    for (const item of manifest.files) {
      if (!item || typeof item.path !== "string" || !item.path.trim()) {
        fail("each asset entry must include a relative path");
        continue;
      }
      if (path.isAbsolute(item.path) || item.path.split(/[\\/]/).includes("..")) {
        fail(`asset path must stay inside the repository: ${item.path}`);
        continue;
      }
      const absolute = path.join(root, item.path);
      if (!fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) {
        fail(`listed asset is missing: ${item.path}`);
        continue;
      }
      const bytes = fs.statSync(absolute).size;
      measuredBytes += bytes;
      if (Number.isFinite(item.bytes) && item.bytes !== bytes) {
        fail(`asset byte count mismatch for ${item.path}: manifest ${item.bytes}, measured ${bytes}`);
      }
      kinds.add(item.kind);
      if (item.kind === "character-model") characterPaths.push(item.path);
    }
    if (measuredBytes < 60_000_000) fail(`full asset package is only ${measuredBytes} bytes; expected at least 60,000,000 bytes`);
    for (const kind of ["character-model", "world-pack", "texture-map", "hdr-sky"]) {
      if (!kinds.has(kind)) fail(`full release is missing asset family: ${kind}`);
    }
    const licensePath = manifest.licenseManifest;
    if (typeof licensePath !== "string" || !licensePath.trim()) {
      fail("licenseManifest must point to the real asset license manifest");
    } else {
      const absoluteLicensePath = path.join(root, licensePath);
      if (!fs.existsSync(absoluteLicensePath) || !fs.statSync(absoluteLicensePath).isFile()) {
        fail(`license manifest does not exist: ${licensePath}`);
      } else {
        try {
          const licenses = JSON.parse(fs.readFileSync(absoluteLicensePath, "utf8"));
          if (!Array.isArray(licenses.assets)) fail("license manifest must contain an assets[] array");
          else for (const modelPath of characterPaths) {
            const record = licenses.assets.find((asset) => asset.path === modelPath);
            if (!record || !record.source || !record.license || !record.evidence) {
              fail(`character model lacks source/license/evidence record: ${modelPath}`);
            }
          }
        } catch (error) {
          fail(`license manifest is not valid JSON: ${error.message}`);
        }
      }
    }
    console.log(`Asset inventory measured: ${measuredBytes.toLocaleString()} bytes across ${manifest.files.length} files`);
  }
}

if (failures) {
  console.error(`Living City release gate blocked: ${failures} check(s) failed. Do not publish a reduced or uncertified build.`);
  process.exitCode = 1;
} else {
  console.log("Living City full-release gate passed.");
}
