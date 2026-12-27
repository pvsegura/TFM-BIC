import { afterEach, describe, expect, it } from "vitest";

import {
  ACTIVE_COURSE,
  COURSES,
  type Course,
  courseHome,
  coursePrefixing,
  instructionFor,
  rememberCourse,
  rememberedCourse,
  resolveCourse,
} from "./courses.js";

const ROOT: Course = {
  id: "aa-bb",
  language: "aa",
  instruction: "bb",
  pathPrefix: "",
  home: "/start",
  studyBase: "/study",
  pricing: "/prices",
  books: "/books",
  pages: ["aa-offer"],
  name: "Aa",
  description: "Aa course.",
} as Course;
const PREFIXED: Course = {
  ...ROOT,
  id: "bb-aa",
  language: "bb",
  instruction: "aa",
  pathPrefix: "/aa",
  home: "/aa",
  studyBase: "/aa/study",
  pricing: "/prices",
  books: "/books",
  pages: [],
} as unknown as Course;
const FICTIONAL = [ROOT, PREFIXED];

afterEach(() => {
  localStorage.clear();
});

describe("the shipped courses", () => {
  it("are Spanish for Polish speakers at the root and Polish for Spanish speakers under /es", () => {
    expect(COURSES.map(({ id, pathPrefix }) => [id, pathPrefix])).toEqual([
      ["es-pl", ""],
      ["pl-es", "/es"],
    ]);
  });

  it("put a page at the root in the root course, with nothing remembered", () => {
    expect(ACTIVE_COURSE.id).toBe("es-pl");
  });

  it("give content its course's learner language", () => {
    expect(instructionFor("es")).toBe("pl");
    expect(instructionFor("pl")).toBe("es");
  });
});

describe("resolveCourse", () => {
  it("takes the course from the URL prefix first, and remembers it", () => {
    expect(resolveCourse(FICTIONAL, "/aa/lessons")).toEqual({ course: PREFIXED, source: "path" });
    expect(rememberedCourse(FICTIONAL)).toBe(PREFIXED);
  });

  it("puts a page a course declares as its own in that course, whatever was remembered", () => {
    rememberCourse("bb-aa");
    expect(resolveCourse(FICTIONAL, "/aa-offer/details")).toEqual({ course: ROOT, source: "page" });
    expect(rememberedCourse(FICTIONAL)).toBe(PREFIXED);
  });

  it("uses the remembered course on a page without a prefix", () => {
    rememberCourse("bb-aa");
    expect(resolveCourse(FICTIONAL, "/learn")).toEqual({ course: PREFIXED, source: "remembered" });
  });

  it("sends an old study link with ?language= to the course of that language, and remembers it", () => {
    expect(resolveCourse(FICTIONAL, "/study/lessons", "?language=bb&level=a1")).toEqual({
      course: PREFIXED,
      source: "path",
    });
    expect(rememberedCourse(FICTIONAL)).toBe(PREFIXED);
  });

  it("ignores ?language= outside the study sections, and a language no course teaches", () => {
    expect(resolveCourse(FICTIONAL, "/start", "?language=bb")).toEqual({
      course: ROOT,
      source: "default",
    });
    expect(resolveCourse(FICTIONAL, "/study/lessons", "?language=zz")).toEqual({
      course: ROOT,
      source: "default",
    });
  });

  it("falls back to the root course", () => {
    expect(resolveCourse(FICTIONAL, "/learn")).toEqual({ course: ROOT, source: "default" });
  });

  it("maps the interface language remembered before courses existed to the course taught in it", () => {
    localStorage.setItem("verbysia-interface-language", "aa");
    expect(rememberedCourse(FICTIONAL)).toBe(PREFIXED);
  });

  it("ignores a remembered course that is no longer offered", () => {
    rememberCourse("zz-yy");
    expect(resolveCourse(FICTIONAL, "/")).toEqual({ course: ROOT, source: "default" });
  });
});

describe("coursePrefixing and courseHome", () => {
  it("match whole path segments only", () => {
    expect(coursePrefixing(FICTIONAL, "/aa")).toBe(PREFIXED);
    expect(coursePrefixing(FICTIONAL, "/aardvark")).toBeUndefined();
    expect(courseHome(ROOT)).toBe("/start");
    expect(courseHome(PREFIXED)).toBe("/aa");
  });
});
