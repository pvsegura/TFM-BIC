import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { cachedPiperRun, groupPiperLines, piperCacheName } from "./piper-batch.js";

const line = (text: string, lengthScale = 1, model = "es_ES-x", speaker = 0) => ({
  model,
  speaker,
  lengthScale,
  text,
});

describe("groupPiperLines", () => {
  it("makes one group per model, speaker and speed and drops repeated lines", () => {
    const groups = groupPiperLines([
      line("Hola"),
      line("Hola  "),
      line("Adiós", 1, "es_ES-x", 1),
      line("Hola", 1.1),
      line("Cześć", 1, "pl_PL-y"),
    ]);
    expect(groups.map((g) => g.map((l) => l.text))).toEqual([
      ["Hola  "],
      ["Adiós"],
      ["Hola"],
      ["Cześć"],
    ]);
  });
});

describe("cachedPiperRun", () => {
  let dir: string;
  beforeEach(async () => {
    dir = await mkdtemp(path.join(tmpdir(), "piper-batch-"));
  });
  afterEach(() => rm(dir, { recursive: true, force: true }));

  it("returns the cached clip, and falls back for a line that was not batched", async () => {
    await writeFile(path.join(dir, piperCacheName(line("Hola"))), "wav".repeat(20));
    await writeFile(path.join(dir, piperCacheName(line("Rota"))), "");
    const run = cachedPiperRun(dir, () => Promise.resolve({ ok: false, reason: "asked Piper" }));
    const voice = { model: "es_ES-x", speaker: 0, lengthScale: 1 };
    const hit = await run(voice, "Hola");
    expect(hit.ok && Buffer.from(hit.wav).toString()).toBe("wav".repeat(20));
    expect(await run(voice, "Rota")).toEqual({ ok: false, reason: "asked Piper" });
    expect(await run(voice, "Otra cosa")).toEqual({ ok: false, reason: "asked Piper" });
  });
});
