import { execFile } from "node:child_process";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import {
  AudioProviderConfigurationError,
  AudioProviderRejectedError,
  AudioProviderUnavailableError,
  type AudioGenerationRequest,
  type AudioGenerationService,
  type GeneratedAudio,
} from "@verbysia/application";

import { isWav } from "./wav.js";

/** One Piper voice: an `.onnx` model name (without extension) and, for multi-speaker models, a speaker. */
export interface PiperVoice {
  model: string;
  speaker?: number | undefined;
  /** Phoneme length: above 1 is slower. */
  lengthScale?: number | undefined;
}

export type PiperRunResult = { ok: true; wav: Uint8Array } | { ok: false; reason: string };

/** Synthesizes one text with one voice and returns the WAV bytes — never throws. */
export type PiperRun = (
  voice: { model: string; speaker: number; lengthScale: number },
  text: string,
) => Promise<PiperRunResult>;

export interface PiperAudioProviderOptions {
  /** The voice per language id (e.g. `pl`, `es`): a narrator speaks each language with its own model. */
  voices: Readonly<Record<string, PiperVoice>>;
  run?: PiperRun;
}

const SLOW_FACTOR = 1.25;

/**
 * Offline text-to-speech with Piper (MIT, runs locally — no account, no cost, no data leaves the
 * machine). Chosen by the owner on 2026-12-20 instead of the paid Gemini TTS for the lesson videos.
 * Piper models speak one language each, so a narrator maps every language it speaks to a model.
 */
export class PiperAudioProvider implements AudioGenerationService {
  private readonly run: PiperRun;

  constructor(private readonly options: PiperAudioProviderOptions) {
    this.run = options.run ?? wslPiperRun;
  }

  async generate(request: AudioGenerationRequest): Promise<GeneratedAudio> {
    const voice = this.options.voices[request.languageId];
    if (!voice) {
      throw new AudioProviderConfigurationError(
        `no Piper voice for language "${request.languageId}"`,
      );
    }
    const lengthScale = (voice.lengthScale ?? 1) * (request.voice === "slow" ? SLOW_FACTOR : 1);
    const result = await this.run(
      { model: voice.model, speaker: voice.speaker ?? 0, lengthScale },
      request.text,
    );
    if (!result.ok) throw new AudioProviderUnavailableError(result.reason);
    if (!isWav(result.wav)) throw new AudioProviderRejectedError("Piper did not return a WAV clip");
    return { data: result.wav, format: "audio/wav", provider: "piper", model: voice.model };
  }
}

const MODEL_NAME = /^[A-Za-z0-9_-]+$/;
const SAFE_PATH = /^[A-Za-z]:[\\/][^'"`$]*$/;
const TIMEOUT_MS = 120_000;

/** C:\x\y → /mnt/c/x/y, so WSL reads and writes where Windows does. */
export function toWsl(windowsPath: string): string {
  const [drive, ...rest] = windowsPath.split(":");
  return `/mnt/${(drive ?? "c").toLowerCase()}${rest.join(":").replace(/\\/g, "/")}`;
}

/**
 * Runs Piper inside WSL Ubuntu, where `infrastructure/tts/setup-piper.sh` installs it in ~/piper.
 * Text and WAV go through files in a temporary folder: WSL's stdin and stdout would re-encode
 * them (accents broke Piper's phonemizer). wsl.exe joins its arguments into one command line, so
 * the command is built only from validated values: a model name of [A-Za-z0-9_-], two numbers
 * and our own temporary paths.
 */
export const wslPiperRun: PiperRun = async (voice, text) => {
  if (!MODEL_NAME.test(voice.model)) return { ok: false, reason: `invalid model "${voice.model}"` };
  if (!Number.isInteger(voice.speaker) || !Number.isFinite(voice.lengthScale)) {
    return { ok: false, reason: "invalid speaker or length scale" };
  }
  const dir = await mkdtemp(path.join(tmpdir(), "verbysia-piper-"));
  try {
    if (!SAFE_PATH.test(dir)) return { ok: false, reason: "unsupported temporary folder" };
    const textFile = path.join(dir, "line.txt");
    const wavFile = path.join(dir, "line.wav");
    await writeFile(textFile, `${text.replace(/\s+/g, " ").trim()}\n`, "utf8");
    const command = `~/piper/piper/piper -q -m ~/piper/${voice.model}.onnx --speaker ${String(voice.speaker)} --length_scale ${voice.lengthScale.toFixed(3)} -f '${toWsl(wavFile)}' < '${toWsl(textFile)}'`;
    const outcome = await new Promise<{ code: number | null; stderr: string }>((resolve) => {
      execFile(
        "wsl",
        ["-d", "Ubuntu", "--", "bash", "-c", command],
        { windowsHide: true, timeout: TIMEOUT_MS },
        (error, _stdout, stderr) => {
          resolve({
            code: error ? (typeof error.code === "number" ? error.code : null) : 0,
            stderr,
          });
        },
      );
    });
    if (outcome.code !== 0) {
      return {
        ok: false,
        reason: `Piper exited with ${String(outcome.code)}: ${outcome.stderr.slice(0, 300)}`,
      };
    }
    return { ok: true, wav: new Uint8Array(await readFile(wavFile)) };
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
};
