import { describe, expect, it } from "vitest";

import { buildWebVtt } from "./composition.js";
import { oneFullStop } from "./markup.js";

describe("oneFullStop", () => {
  it("drops the inner full stop of a quoted sentence that another full stop follows", () => {
    expect(oneFullStop("Javier mówi: „Zasnął.”. Co odpowiada Ola?")).toBe(
      "Javier mówi: „Zasnął”. Co odpowiada Ola?",
    );
    expect(oneFullStop("Kasia dice: «Ven.». ¿Qué contesta?")).toBe(
      "Kasia dice: «Ven». ¿Qué contesta?",
    );
  });

  it("leaves questions, exclamations and ellipses as they are", () => {
    for (const text of ["„Kiedy?”. Co", "«¡Hola!». Qué", "„No nie wiem...”. Co", "„Tak.” Co"])
      expect(oneFullStop(text)).toBe(text);
  });

  it("applies to the subtitles too", () => {
    expect(buildWebVtt([{ start: 0, end: 1, text: "«Ven.». ¿Qué?" }])).toContain("«Ven». ¿Qué?");
  });
});
