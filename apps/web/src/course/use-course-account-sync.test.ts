import { describe, expect, it } from "vitest";

import type { Course } from "./courses.js";
import { decideCourseSync } from "./use-course-account-sync.js";

const A = { id: "aa-bb", pathPrefix: "" } as Course;
const B = { id: "bb-aa", pathPrefix: "/aa" } as Course;
const COURSES = [A, B];

describe("decideCourseSync", () => {
  it("does nothing when the account and the page agree", () => {
    expect(decideCourseSync("aa-bb", A, "default", COURSES)).toEqual({ kind: "none" });
  });

  it("records the page's course when the account has none, or an unknown one", () => {
    expect(decideCourseSync(null, A, "default", COURSES)).toEqual({ kind: "record" });
    expect(decideCourseSync("zz-yy", A, "remembered", COURSES)).toEqual({ kind: "record" });
  });

  it("records the page's course when the URL chose it explicitly", () => {
    expect(decideCourseSync("aa-bb", B, "path", COURSES)).toEqual({ kind: "record" });
  });

  it("follows the account when the page's course only came from memory or the default", () => {
    expect(decideCourseSync("bb-aa", A, "default", COURSES)).toEqual({ kind: "follow", course: B });
    expect(decideCourseSync("bb-aa", A, "remembered", COURSES)).toEqual({
      kind: "follow",
      course: B,
    });
  });

  it("leaves the account alone on a page a course owns without its prefix", () => {
    expect(decideCourseSync("bb-aa", A, "page", COURSES)).toEqual({ kind: "none" });
  });
});
