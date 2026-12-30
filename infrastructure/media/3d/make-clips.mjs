#!/usr/bin/env node
// 3D opening clips of the lesson videos (style approved by the owner on 2026-12-24): the first
// exchange of each lesson's own dialogue, 8–15 s, acted by 3D characters in the lesson's place.
//
//   node infrastructure/media/3d/make-clips.mjs --language es|pl [--only id,id] [--limit n] [--videos]
//
// Needs Blender (BLENDER, or the default folder below), FFmpeg, and the lesson's voice clips
// ("media voices"). Blender renders the characters on a transparent background with the CPU (the
// GPU driver of the operator's laptop crashes EEVEE), 12 frames a second; the empty sets are
// rendered once and reused; FFmpeg adds the slow push-in, the captions and the voices. Everything
// goes to the git-ignored .media-build/clips3d/ and is resumable: finished frames and clips are
// kept. "--videos" then renders the lesson's video, which picks the clip up (see hyperframes-
// video-renderer.ts).
import { execFileSync, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

import { planClip, soundTrack } from "./plan-clip.mjs";

const here = import.meta.dirname;
const root = path.resolve(here, "../../..");
const build = path.join(root, ".media-build/clips3d");
const BLENDER =
  process.env.BLENDER ??
  path.join(
    process.env.USERPROFILE ?? "",
    "blender-dl/app/Blender Foundation/Blender 5.3/blender.exe",
  );
/** Bump when the look of the clips changes: finished clips are then made again. */
const VERSION = 1;
const FPS = 12;
const OUT_FPS = 30;

const { values } = parseArgs({
  options: {
    language: { type: "string", default: "es" },
    only: { type: "string" },
    limit: { type: "string", default: "999" },
    videos: { type: "boolean", default: false },
    "plan-only": { type: "boolean", default: false },
  },
});
const lang = values.language;
const log = (s) => console.log(`${new Date().toTimeString().slice(0, 8)}  ${s}`);
const json = (f) => JSON.parse(readFileSync(f, "utf8"));
const ff = (args, opt = {}) =>
  execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { maxBuffer: 1 << 28, ...opt });

function blender(args) {
  return new Promise((resolve, reject) => {
    const p = spawn(
      BLENDER,
      ["-b", "--factory-startup", "-noaudio", "-P", path.join(here, "clip.py"), "--", ...args],
      { windowsHide: true },
    );
    let tail = "";
    const keep = (d) => {
      tail = (tail + d).slice(-3000);
    };
    p.stdout.on("data", keep);
    p.stderr.on("data", keep);
    p.on("close", (code) =>
      code === 0 && !/Error:/.test(tail)
        ? resolve()
        : reject(new Error(`Blender ${code}: ${tail.slice(-900)}`)),
    );
    p.on("error", reject);
  });
}

async function captions(spec, dir) {
  const req = createRequire(path.join(root, "packages/data/package.json"));
  const font = path.dirname(
    req.resolve(
      "@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
    ),
  );
  const url = (n) => pathToFileURL(path.join(font, n)).href;
  mkdirSync(dir, { recursive: true });
  const page = path.join(dir, "caption.html");
  writeFileSync(
    page,
    readFileSync(path.join(here, "caption.html"), "utf8")
      .replace("LATINEXT", url("bricolage-grotesque-latin-ext-wght-normal.woff2"))
      .replace("LATIN", url("bricolage-grotesque-latin-wght-normal.woff2")),
  );
  const { chromium } = createRequire(path.join(root, "package.json"))("@playwright/test");
  const browser = await chromium.launch();
  try {
    const p = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await p.goto(pathToFileURL(page).href);
    await p.evaluate(async (j) => {
      init(j);
      for (const c of j.captions) {
        set(c.a + 0.5);
        await document.fonts.ready;
      }
    }, spec);
    let last = "",
      lastFile = "";
    for (let f = 0; f < Math.round(spec.duration * OUT_FPS); f += 1) {
      const file = path.join(dir, `c${String(f).padStart(4, "0")}.png`);
      const state = await p.evaluate((t) => set(t), f / OUT_FPS);
      if (state === last) copyFileSync(lastFile, file);
      else await p.screenshot({ path: file, omitBackground: true });
      last = state;
      lastFile = file;
    }
  } finally {
    await browser.close();
  }
}

function mount(spec, dir, target) {
  const parts = [];
  let from = 0;
  for (const [i, shot] of spec.shots.entries()) {
    const frames = Math.round((shot.end - from) * OUT_FPS);
    const x = { W: 0.5, L: 0.3, R: 0.7 }[shot.cam];
    const part = path.join(dir, `part${i}.mkv`);
    ff([
      "-loop",
      "1",
      "-framerate",
      String(OUT_FPS),
      "-i",
      path.join(build, "plates", `${spec.env}-${spec.time}-${shot.cam}.png`),
      "-framerate",
      String(FPS),
      "-start_number",
      String(Math.round(from * FPS)),
      "-i",
      path.join(dir, "frames/f%04d.png"),
      "-framerate",
      String(OUT_FPS),
      "-start_number",
      String(Math.round(from * OUT_FPS)),
      "-i",
      path.join(dir, "captions/c%04d.png"),
      "-filter_complex",
      `[1]fps=${OUT_FPS}[fg];[0][fg]overlay=format=gbrp:eof_action=repeat,scale=2560:1440:flags=bicubic,zoompan=z='1+0.0085*on/${OUT_FPS}':x='(iw-iw/zoom)*${x}':y='(ih-ih/zoom)*0.25':d=1:s=1280x720:fps=${OUT_FPS},format=gbrp[v];[v][2]overlay=format=gbrp:eof_action=repeat,format=yuv444p`,
      "-frames:v",
      String(frames),
      "-c:v",
      "libx264",
      "-qp",
      "0",
      "-preset",
      "ultrafast",
      part,
    ]);
    parts.push(part);
    from = shot.end;
  }
  const list = path.join(dir, "parts.txt");
  writeFileSync(list, parts.map((p) => `file '${p.replaceAll("\\", "/")}'`).join("\n"));
  const voices = spec.lines.flatMap((l) => ["-i", path.join(root, "content/media", l.clip)]);
  const delays = spec.lines
    .map((l, i) => `[${i + 1}]aresample=48000,adelay=${Math.round(l.start * 1000)}:all=1[a${i}]`)
    .join(";");
  ff([
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    list,
    ...voices,
    "-filter_complex",
    `[0]fade=in:st=0:d=0.3:color=0xefe9fb,fade=out:st=${(spec.duration - 0.3).toFixed(3)}:d=0.3:color=0xefe9fb,format=yuv420p[v];${delays};${spec.lines.map((_, i) => `[a${i}]`).join("")}amix=inputs=${spec.lines.length}:normalize=0,apad,atrim=0:${spec.duration.toFixed(3)},aformat=channel_layouts=stereo[a]`,
    "-map",
    "[v]",
    "-map",
    "[a]",
    "-c:v",
    "libx264",
    "-crf",
    "17",
    "-preset",
    "medium",
    "-c:a",
    "aac",
    "-b:a",
    "160k",
    "-ar",
    "48000",
    "-movflags",
    "+faststart",
    `${target}.part.mp4`,
  ]);
  renameSync(`${target}.part.mp4`, target);
}

const base = path.join(root, "content/languages", lang);
const index = json(path.join(root, "content/media", lang, "audio/clips.json"));
const clipOf = new Map(Object.values(index).map((c) => [`${c.narratorId}|${c.text}`, c]));
const lessons = new Map();
for (const level of readdirSync(path.join(base, "levels"))) {
  const dir = path.join(base, "levels", level, "content");
  if (!existsSync(dir)) continue;
  for (const f of readdirSync(dir)) {
    const l = json(path.join(dir, f));
    if (l.type === "lesson") lessons.set(l.id, { ...l, level });
  }
}
const wanted = values.only?.split(",");
const ids = json(path.join(base, "media/plan.json"))
  .lessons.map((l) => l.contentId)
  .filter((id) => !wanted || wanted.includes(id));
let made = 0,
  failed = 0;
mkdirSync(path.join(build, "out"), { recursive: true });
for (const id of ids) {
  if (made >= Number(values.limit)) break;
  try {
    const spec = planClip(
      json(path.join(base, "media/lessons", `${id}.json`)),
      lessons.get(id),
      (voice, text) => clipOf.get(`${voice}|${text.replace(/\s+/g, " ").trim()}`),
    );
    if (!spec) {
      log(`${id}: no exchange between two people — no clip`);
      continue;
    }
    if (values["plan-only"]) {
      log(
        `${id}: ${spec.env}/${spec.time} ${spec.looks.L}+${spec.looks.R} ${spec.duration.toFixed(1)} s ${spec.shots.map((s) => s.cam + s.end.toFixed(1)).join(" ")} | ${spec.lines.map((l) => l.do + ":" + l.text).join(" | ")}`,
      );
      continue;
    }
    for (const l of spec.lines)
      Object.assign(
        l,
        soundTrack(
          ff([
            "-i",
            path.join(root, "content/media", l.clip),
            "-ac",
            "1",
            "-ar",
            "15000",
            "-f",
            "s16le",
            "-",
          ]),
          l,
        ),
      );
    for (const c of spec.captions)
      c.words = spec.lines[c.line].words.map(([w, t]) => [w, t + spec.lines[c.line].start]);
    const hash = createHash("sha256")
      .update(JSON.stringify([VERSION, spec]))
      .digest("hex")
      .slice(0, 16);
    const target = path.join(build, "out", `${id}.mp4`);
    const sidecar = path.join(build, "out", `${id}.json`);
    if (!(existsSync(target) && existsSync(sidecar) && json(sidecar).hash === hash)) {
      const t0 = Date.now();
      const plate = `${spec.env}-${spec.time}`;
      if (["W", "L", "R"].some((c) => !existsSync(path.join(build, "plates", `${plate}-${c}.png`))))
        await blender([`plate=${plate}`, `out=${path.join(build, "plates")}`]);
      const dir = path.join(build, "work", `${id}-${hash}`);
      mkdirSync(dir, { recursive: true });
      writeFileSync(path.join(dir, "spec.json"), JSON.stringify({ ...spec, fps: FPS }));
      await blender([
        `spec=${path.join(dir, "spec.json")}`,
        `out=${path.join(dir, "frames")}`,
        `spp=${process.env.CLIP_SPP ?? "7"}`,
      ]);
      await captions(spec, path.join(dir, "captions"));
      mount(spec, dir, target);
      writeFileSync(
        sidecar,
        JSON.stringify({
          hash,
          durationSeconds: spec.duration,
          cues: spec.lines.map((l) => ({ start: l.start, end: l.start + l.dur, text: l.text })),
        }),
      );
      rmSync(dir, { recursive: true, force: true });
      made += 1;
      log(
        `${id}: clip ready, ${spec.duration.toFixed(1)} s, made in ${((Date.now() - t0) / 60000).toFixed(1)} min`,
      );
    }
    // The clip the finished video was made with: a video is not looked at again until it changes.
    // Writing "redo" in this file renders the video again with the same clip (a template fix).
    const done = path.join(build, "out", `${id}.video`);
    const madeWith = existsSync(done) ? readFileSync(done, "utf8").trim() : "";
    if (values.videos && madeWith !== hash) {
      const out = execFileSync(
        "pnpm",
        [
          "--filter",
          "@verbysia/data",
          "media",
          "generate",
          "--language",
          lang,
          "--only",
          `lesson:${id}`,
          "--max-calls",
          "1",
          ...(madeWith === "redo" ? ["--force"] : []),
        ],
        { cwd: root, shell: process.platform === "win32", encoding: "utf8", maxBuffer: 1 << 26 },
      );
      const outcome = out
        .split("\n")
        .filter((l) => / (ready|skipped|failed) /.test(l))
        .at(-1);
      log(outcome ?? "no outcome");
      if (/ (ready|skipped) /.test(outcome ?? "")) writeFileSync(done, hash);
    }
  } catch (error) {
    failed += 1;
    log(`${id}: FAILED — ${String(error.message).slice(-700)}`);
  }
}
log(`done: ${made} clips made, ${failed} failed`);
