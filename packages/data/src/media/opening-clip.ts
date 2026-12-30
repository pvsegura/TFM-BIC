import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

/** The 3D scene a lesson video can open with, made by `infrastructure/media/3d/make-clips.mjs`. */
export interface OpeningClip {
  file: string;
  /** Changes when the clip does, so the video is rendered again. */
  hash: string;
  durationSeconds: number;
  cues: { start: number; end: number; text: string }[];
}

/** The finished clip of a lesson, or undefined when it has none (the video then starts in 2D). */
export function findOpeningClip(root: string, contentId: string): OpeningClip | undefined {
  const file = path.join(root, `${contentId}.mp4`);
  const sidecar = path.join(root, `${contentId}.json`);
  if (!existsSync(file) || !existsSync(sidecar)) return undefined;
  // Written by our own tool next to the clip, in a folder nobody else writes to.
  const info = JSON.parse(readFileSync(sidecar, "utf8")) as Omit<OpeningClip, "file">;
  if (!info.hash || !(info.durationSeconds > 0) || !Array.isArray(info.cues)) {
    throw new Error(`${sidecar} does not describe an opening clip.`);
  }
  return { file, ...info };
}

/** The captions of clip + video: the video's own cues start when the clip ends. */
export function withOpeningCues(
  clip: Pick<OpeningClip, "cues" | "durationSeconds"> | undefined,
  cues: { start: number; end: number; text: string }[],
) {
  if (!clip) return cues;
  const by = clip.durationSeconds;
  return [...clip.cues, ...cues.map((c) => ({ ...c, start: c.start + by, end: c.end + by }))];
}
