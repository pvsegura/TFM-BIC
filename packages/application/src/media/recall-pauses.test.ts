import { describe, expect, it } from "vitest";

import { recallPauses } from "./build-lesson-video-script.js";

describe("recallPauses", () => {
  it("never leaves less than 6 s to answer and 3.5 s to repeat", () => {
    expect(recallPauses("Sí.", 2.5)).toEqual({ think: 6, repeat: 3.5 });
  });

  it("gives longer answers more time", () => {
    const short = recallPauses("Hola, encantado. ¡Qué luminoso!", 3.5);
    const long = recallPauses("Claro, pero hay otras personas interesadas en el piso.", 3.5);
    expect(short).toEqual({ think: 7.3, repeat: 4.8 });
    expect(long.think).toBeGreaterThan(short.think);
    expect(long.repeat).toBeGreaterThan(short.repeat);
  });

  it("stops growing so that a very long answer does not stall the video", () => {
    expect(recallPauses("a".repeat(400), 3.5)).toEqual({ think: 15, repeat: 11 });
  });
});
