import { describe, expect, it } from "vitest";

import { courseFileSchema } from "./course-file.schema.js";

const ENTRY = {
  id: "aa-bb",
  language: "aa",
  instruction: "bb",
  pathPrefix: "",
  name: "Aa for Bb speakers",
  description: "A course.",
};

describe("courseFileSchema", () => {
  it("accepts a course list", () => {
    expect(courseFileSchema.parse({ schemaVersion: 1, courses: [ENTRY] }).courses[0]?.id).toBe(
      "aa-bb",
    );
  });

  it("rejects a malformed id, an unknown key and an empty list", () => {
    expect(
      courseFileSchema.safeParse({ schemaVersion: 1, courses: [{ ...ENTRY, id: "AA_BB" }] })
        .success,
    ).toBe(false);
    expect(
      courseFileSchema.safeParse({ schemaVersion: 1, courses: [{ ...ENTRY, paid: true }] }).success,
    ).toBe(false);
    expect(courseFileSchema.safeParse({ schemaVersion: 1, courses: [] }).success).toBe(false);
  });
});
