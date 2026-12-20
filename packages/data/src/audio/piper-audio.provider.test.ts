import {
  AudioProviderConfigurationError,
  AudioProviderRejectedError,
  AudioProviderUnavailableError,
} from "@verbysia/application";
import { createLanguageId } from "@verbysia/domain";
import { describe, expect, it } from "vitest";

import { PiperAudioProvider, type PiperRun } from "./piper-audio.provider.js";
import { encodeWavPcm16 } from "./wav.js";

const wav = encodeWavPcm16(new Int16Array(100), 22050);
const request = (text: string, lang = "pl", voice: "standard" | "slow" = "standard") => ({
  text,
  languageId: createLanguageId(lang),
  locale: lang,
  voice,
});
const voices = {
  pl: { model: "pl_PL-gosia-medium" },
  es: { model: "es_ES-sharvard-medium", speaker: 1, lengthScale: 1.1 },
};

describe("PiperAudioProvider", () => {
  it("speaks each line with the voice configured for its language", async () => {
    const calls: Parameters<PiperRun>[] = [];
    const run: PiperRun = (...args) => {
      calls.push(args);
      return Promise.resolve({ ok: true, wav });
    };
    const provider = new PiperAudioProvider({ voices, run });

    const audio = await provider.generate(request("Dzień dobry."));
    await provider.generate(request("Buenos días.", "es"));

    expect(audio).toEqual({
      data: wav,
      format: "audio/wav",
      provider: "piper",
      model: "pl_PL-gosia-medium",
    });
    expect(calls).toEqual([
      [{ model: "pl_PL-gosia-medium", speaker: 0, lengthScale: 1 }, "Dzień dobry."],
      [{ model: "es_ES-sharvard-medium", speaker: 1, lengthScale: 1.1 }, "Buenos días."],
    ]);
  });

  it("speaks slower for the slow voice profile", async () => {
    const calls: Parameters<PiperRun>[] = [];
    const provider = new PiperAudioProvider({
      voices,
      run: (...args) => {
        calls.push(args);
        return Promise.resolve({ ok: true, wav });
      },
    });

    await provider.generate(request("Dom.", "pl", "slow"));

    expect(calls[0]?.[0].lengthScale).toBeCloseTo(1.25);
  });

  it("refuses a language that has no voice, without running Piper", async () => {
    let ran = false;
    const provider = new PiperAudioProvider({
      voices,
      run: () => {
        ran = true;
        return Promise.resolve({ ok: true, wav });
      },
    });

    await expect(provider.generate(request("Hello.", "en"))).rejects.toBeInstanceOf(
      AudioProviderConfigurationError,
    );
    expect(ran).toBe(false);
  });

  it("reports Piper failing to run as unavailable", async () => {
    const provider = new PiperAudioProvider({
      voices,
      run: () => Promise.resolve({ ok: false, reason: "exit code 1" }),
    });

    await expect(provider.generate(request("Dom."))).rejects.toBeInstanceOf(
      AudioProviderUnavailableError,
    );
  });

  it("rejects output that is not a WAV clip", async () => {
    const provider = new PiperAudioProvider({
      voices,
      run: () => Promise.resolve({ ok: true, wav: new Uint8Array([1, 2, 3]) }),
    });

    await expect(provider.generate(request("Dom."))).rejects.toBeInstanceOf(
      AudioProviderRejectedError,
    );
  });
});
