// Turns the lesson photos (content/images/*.png) into WebP, about 15 times lighter, and renames
// them everywhere they are used: lessons, credits, plan and the content-authoring scripts.
// Run it after adding new photos as PNG. Needs ffmpeg on the PATH.
//
//   node infrastructure/images/to-webp.mjs
import { spawnSync } from "node:child_process";
import { readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const images = path.join(repoRoot, "content/images");
const kb = (file) => Math.round(statSync(file).size / 1024);

let photos = 0;
let before = 0;
let after = 0;
for (const name of readdirSync(images).filter((file) => file.endsWith(".png"))) {
  const source = path.join(images, name);
  const target = path.join(images, name.replace(/\.png$/, ".webp"));
  const partial = `${target}.part`;
  const args = ["-v", "error", "-y", "-i", source, "-c:v", "libwebp", "-quality", "82"];
  const run = spawnSync(
    "ffmpeg",
    [...args, "-compression_level", "6", "-preset", "photo", "-f", "webp", partial],
    { encoding: "utf8" },
  );
  if (run.status !== 0) throw new Error(`${name}: ${run.stderr || run.error}`);
  renameSync(partial, target);
  before += kb(source);
  after += kb(target);
  rmSync(source);
  photos += 1;
}

const webp = new Set(readdirSync(images).filter((file) => file.endsWith(".webp")));
const roots = ["content/languages", "content/images", "infrastructure/content-authoring"];
let changed = 0;
for (const root of roots) {
  for (const entry of readdirSync(path.join(repoRoot, root), { recursive: true })) {
    if (!/\.(json|mjs)$/.test(entry)) continue;
    const file = path.join(repoRoot, root, entry);
    const text = readFileSync(file, "utf8");
    const next = text.replace(/[a-z0-9]+(?:-[a-z0-9]+)*\.png/g, (name) => {
      const lighter = name.replace(/png$/, "webp");
      return webp.has(lighter) ? lighter : name;
    });
    if (next === text) continue;
    writeFileSync(file, next);
    changed += 1;
  }
}
console.log(`${photos} photos: ${before} KB -> ${after} KB; ${changed} files updated.`);
