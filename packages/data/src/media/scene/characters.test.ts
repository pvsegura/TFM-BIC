import { describe, expect, it } from "vitest";

import { LOOKS, lookFor } from "./characters.js";

describe("lookFor", () => {
  it.each([
    ["barista", "f1", "barista-f"],
    ["barista", "m2", "barista"],
    ["shopkeeper", "m3", "shopkeeper-m"],
    ["shopkeeper", "f1", "shopkeeper"],
    ["shopkeeper", undefined, "shopkeeper"],
    ["woman-a", "f2", "woman-a"],
  ])("draws %s with voice %s as %s", (look, voice, expected) => {
    expect(lookFor({ look, voice })).toBe(expected);
    expect(LOOKS[expected]).toBeDefined();
  });
});
