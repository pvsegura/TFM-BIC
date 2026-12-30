import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { statSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

import { toWsl, type PiperRun } from "./piper-audio.provider.js";

export interface PiperLine {
  model: string;
  speaker: number;
  lengthScale: number;
  text: string;
}

/** A clip Piper was stopped in the middle of is an empty file, not a clip. */
const hasBytes = (file: string) => (statSync(file, { throwIfNoEntry: false })?.size ?? 0) > 44;

const clean = (text: string) => text.replace(/\s+/g, " ").trim();

/** Where the WAV of one line is kept in the cache folder. */
export function piperCacheName(line: PiperLine): string {
  const id = [line.model, line.speaker, line.lengthScale.toFixed(3), clean(line.text)];
  return `${createHash("sha256").update(JSON.stringify(id)).digest("hex").slice(0, 24)}.wav`;
}

/** Lines grouped by what one Piper process can say: one model, speaker and speed. Repeats are dropped. */
export function groupPiperLines(lines: readonly PiperLine[]): PiperLine[][] {
  const groups = new Map<string, Map<string, PiperLine>>();
  for (const line of lines) {
    const key = `${line.model}#${String(line.speaker)}@${line.lengthScale.toFixed(3)}`;
    const group = groups.get(key) ?? new Map<string, PiperLine>();
    group.set(piperCacheName(line), line);
    groups.set(key, group);
  }
  return [...groups.values()].map((group) => [...group.values()]);
}

/** Uses a WAV made by `piperBatch` when there is one, else asks Piper for this single line. */
export function cachedPiperRun(cacheDir: string, fallback: PiperRun): PiperRun {
  return async (voice, text) => {
    const file = path.join(cacheDir, piperCacheName({ ...voice, text }));
    if (hasBytes(file)) return { ok: true, wav: new Uint8Array(await readFile(file)) };
    return fallback(voice, text);
  };
}

const SAFE = /^[A-Za-z0-9_-]+$/;
const SAFE_DIR = /^[A-Za-z]:[\\/][^'"`$]*$/;

/**
 * Speaks many lines with one Piper process per voice and speed, instead of one per line: loading
 * the model is most of the cost of a line. The lines travel in a JSON-lines file, never in the
 * command line, which is built only from validated values and our own paths.
 */
export async function piperBatch(
  lines: readonly PiperLine[],
  cacheDir: string,
  onGroup?: (label: string, count: number) => void,
): Promise<void> {
  if (!SAFE_DIR.test(cacheDir)) throw new Error("Unsupported cache folder for Piper.");
  await mkdir(cacheDir, { recursive: true });
  const missing = lines.filter((l) => !hasBytes(path.join(cacheDir, piperCacheName(l))));
  for (const group of groupPiperLines(missing)) {
    const first = group[0];
    if (!first) continue;
    if (
      !SAFE.test(first.model) ||
      !Number.isInteger(first.speaker) ||
      !Number.isFinite(first.lengthScale)
    ) {
      throw new Error(`Invalid Piper voice "${first.model}".`);
    }
    onGroup?.(`${first.model} ×${first.lengthScale.toFixed(2)}`, group.length);
    const input = path.join(cacheDir, "lines.jsonl");
    const rows = group.map((line) =>
      JSON.stringify({
        text: clean(line.text),
        output_file: toWsl(path.join(cacheDir, piperCacheName(line))),
      }),
    );
    await writeFile(input, `${rows.join("\n")}\n`, "utf8");
    const command = `~/piper/piper/piper -q -m ~/piper/${first.model}.onnx --speaker ${String(first.speaker)} --length_scale ${first.lengthScale.toFixed(3)} --json-input < '${toWsl(input)}'`;
    await new Promise<void>((resolve, reject) => {
      execFile(
        "wsl",
        ["-d", "Ubuntu", "--", "bash", "-c", command],
        { windowsHide: true, timeout: 4 * 60 * 60_000, maxBuffer: 1 << 26 },
        (error, _stdout, stderr) => {
          if (error) reject(new Error(`Piper failed: ${stderr.slice(0, 300) || error.message}`));
          else resolve();
        },
      );
    });
  }
}
