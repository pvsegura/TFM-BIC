import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { findOpeningClip, withOpeningCues } from "./opening-clip.js";

describe("opening clip", () => {
  let dir: string;
  beforeEach(async () => {
    dir = await mkdtemp(path.join(tmpdir(), "opening-clip-"));
  });
  afterEach(() => rm(dir, { recursive: true, force: true }));

  it("is found only when both the video and its description are there", async () => {
    const info = { hash: "abc", durationSeconds: 9.5, cues: [{ start: 1, end: 2, text: "Hola" }] };
    await writeFile(path.join(dir, "es-x.json"), JSON.stringify(info));
    expect(findOpeningClip(dir, "es-x")).toBeUndefined();
    await writeFile(path.join(dir, "es-x.mp4"), "video");
    expect(findOpeningClip(dir, "es-x")).toEqual({ file: path.join(dir, "es-x.mp4"), ...info });
  });

  it("moves the video's captions after the clip", () => {
    const own = [{ start: 0.5, end: 1, text: "B" }];
    const clip = { durationSeconds: 10, cues: [{ start: 1, end: 2, text: "A" }] };
    expect(withOpeningCues(clip, own)).toEqual([
      { start: 1, end: 2, text: "A" },
      { start: 10.5, end: 11, text: "B" },
    ]);
    expect(withOpeningCues(undefined, own)).toEqual(own);
  });
});
