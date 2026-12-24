import { describe, expect, it } from "vitest";

import { COURSES } from "../course/courses.js";
import { routes } from "../router.js";
import { GUIDE_FILES, guidePages, sectionsOf } from "./guides.js";

const routePaths = new Set((routes[0]?.children ?? []).map((route) => route.path));

describe("the public guides (content/guides)", () => {
  it("exist for every course, under addresses that belong to it and that the app routes", () => {
    expect(GUIDE_FILES.map((file) => file.courseId).sort()).toEqual(
      COURSES.map((course) => course.id).sort(),
    );
    for (const file of GUIDE_FILES) {
      const course = COURSES.find((candidate) => candidate.id === file.courseId);
      const owned =
        course?.pathPrefix === ""
          ? course.pages.includes(file.basePath.slice(1))
          : file.basePath.startsWith(`${course?.pathPrefix}/`);
      expect(owned, file.basePath).toBe(true);
      expect(routePaths.has(file.basePath.slice(1))).toBe(true);
      expect(routePaths.has(`${file.basePath.slice(1)}/:slug`)).toBe(true);
    }
  });

  it("each have something to explain, and a title and description of their own", () => {
    for (const guide of GUIDE_FILES.flatMap((file) => file.guides)) {
      expect(sectionsOf(guide).length, guide.slug).toBeGreaterThan(0);
    }
    const pages = guidePages();
    for (const key of ["path", "title", "description"] as const) {
      expect(new Set(pages.map((page) => page[key])).size, key).toBe(pages.length);
    }
  });
});
