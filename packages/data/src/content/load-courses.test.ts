import { describe, expect, it } from "vitest";

import { DEFAULT_CONTENT_ROOT } from "./content-root.js";
import { loadContentCatalog } from "./load-content-catalog.js";
import { loadCourses } from "./load-courses.js";
import { contentFile, languageFile, makeContentRoot } from "./test-support/content-fixtures.js";

const course = (language: string, instruction: string, pathPrefix: string) => ({
  id: `${language}-${instruction}`,
  language,
  instruction,
  pathPrefix,
  name: `Course ${language}-${instruction}`,
  description: "A course.",
  home: "/start",
  studyBase: "/study",
  pricing: "/prices",
  books: "/books",
  cta: "Open",
});

async function load(files: Record<string, unknown>) {
  const handle = await makeContentRoot({
    "languages/xx/language.json": languageFile("xx"),
    "languages/xx/levels/a1/content/xx-hello.json": contentFile("xx-hello", "xx", "a1", {
      instructionLanguage: "yy",
    }),
    ...files,
  });
  try {
    const catalog = await loadContentCatalog(handle.root);
    if (!catalog.ok) throw new Error(JSON.stringify(catalog.issues));
    return await loadCourses(handle.root, catalog.catalog);
  } finally {
    await handle.cleanup();
  }
}

describe("loadCourses", () => {
  it("declares no courses when the tree has no courses.json", async () => {
    expect(await load({})).toEqual({ ok: true, courses: [] });
  });

  it("reads the courses, keeping only what the server needs", async () => {
    const result = await load({
      "courses.json": { schemaVersion: 1, courses: [course("xx", "yy", "")] },
    });
    expect(result).toEqual({
      ok: true,
      courses: [{ id: "xx-yy", language: "xx", instruction: "yy", pathPrefix: "" }],
    });
  });

  it("reports content that belongs to no declared course", async () => {
    const result = await load({
      "courses.json": { schemaVersion: 1, courses: [course("xx", "zz", "")] },
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.issues[0]?.location).toBe("courses.json");
      expect(result.issues.map((issue) => issue.message).join("\n")).toMatch(/no course "xx-yy"/);
    }
  });

  it("reports a malformed file", async () => {
    const result = await load({ "courses.json": { schemaVersion: 1, courses: [] } });
    expect(result.ok).toBe(false);
  });
});

describe("the shipped courses", () => {
  it("are Spanish for Polish speakers at the root and Polish for Spanish speakers under /es", async () => {
    const catalog = await loadContentCatalog(DEFAULT_CONTENT_ROOT);
    if (!catalog.ok) throw new Error("shipped content is invalid");
    const result = await loadCourses(DEFAULT_CONTENT_ROOT, catalog.catalog);
    expect(result).toEqual({
      ok: true,
      courses: [
        { id: "es-pl", language: "es", instruction: "pl", pathPrefix: "" },
        { id: "pl-es", language: "pl", instruction: "es", pathPrefix: "/es" },
      ],
    });
  });
});
