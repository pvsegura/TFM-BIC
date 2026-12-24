import { readdirSync, readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

const ROOT = new URL("../../../../content/", import.meta.url);

interface Item {
  id: string;
  unit?: number;
  levelId?: string;
  access?: string;
}

function read<T>(path: string): T {
  return JSON.parse(readFileSync(new URL(path, ROOT), "utf8")) as T;
}

/**
 * What the pricing pages promise: in every course the 7-day challenge (unit 0) and unit 1 of A1 are
 * free, and nothing after them is. A lesson marked `free` by mistake gives the course away.
 */
describe("the free part of each course", () => {
  const { courses } = read<{ courses: { language: string }[] }>("courses.json");

  it.each(courses.map((course) => course.language))("%s: units 0 and 1 of A1, no more", (code) => {
    const base = `languages/${code}/levels/`;
    for (const level of readdirSync(new URL(base, ROOT))) {
      const folder = `${base}${level}/content/`;
      for (const file of readdirSync(new URL(folder, ROOT))) {
        const item = read<Item>(folder + file);
        const isFree = level === "a1" && item.unit !== undefined && item.unit <= 1;
        expect(item.access === "free", item.id).toBe(isFree);
      }
    }
  });
});
