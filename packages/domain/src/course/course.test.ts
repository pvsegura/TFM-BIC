import { describe, expect, it } from "vitest";

import { createLanguageId } from "../language/language-id.js";
import { createCourseId } from "./course-selection.js";
import { type Course, type CourseId, courseForPath, validateCourses } from "./course.js";
import { InvalidCourseIdError } from "./errors/invalid-course-id.error.js";

const L = createLanguageId;
const course = (language: string, instruction: string, pathPrefix: string): Course => ({
  id: `${language}-${instruction}` as CourseId,
  language: L(language),
  instruction: L(instruction),
  pathPrefix,
});

const ROOT = course("aa", "bb", "");
const PREFIXED = course("bb", "aa", "/aa");

describe("validateCourses", () => {
  it("accepts one root course and prefixed ones that cover all the content", () => {
    expect(
      validateCourses(
        [ROOT, PREFIXED],
        [L("aa"), L("bb")],
        [{ language: L("aa"), instruction: L("bb") }],
      ),
    ).toEqual([]);
  });

  it("reports every problem at once", () => {
    const issues = validateCourses(
      [
        { ...course("aa", "bb", "/x"), id: "zz-bb" as CourseId },
        course("cc", "cc", "/x"),
        course("aa", "bb", "nope"),
      ],
      [L("aa")],
      [{ language: L("dd"), instruction: L("aa") }],
    );
    expect(issues.join("\n")).toMatch(/must be named "aa-bb"/);
    expect(issues.join("\n")).toMatch(/undeclared language "cc"/);
    expect(issues.join("\n")).toMatch(/taught in the language it teaches/);
    expect(issues.join("\n")).toMatch(/share the pathPrefix "\/x"/);
    expect(issues.join("\n")).toMatch(/invalid pathPrefix "nope"/);
    expect(issues.join("\n")).toMatch(/site root/);
    expect(issues.join("\n")).toMatch(/no course "dd-aa"/);
  });
});

describe("courseForPath", () => {
  it("picks the course whose prefix starts the path, else the root course", () => {
    expect(courseForPath([ROOT, PREFIXED], "/aa")).toBe(PREFIXED);
    expect(courseForPath([ROOT, PREFIXED], "/aa/lessons")).toBe(PREFIXED);
    expect(courseForPath([ROOT, PREFIXED], "/aardvark")).toBe(ROOT);
    expect(courseForPath([ROOT, PREFIXED], "/")).toBe(ROOT);
    expect(courseForPath([], "/")).toBeUndefined();
  });
});

describe("createCourseId", () => {
  it("accepts only an offered course, byte for byte", () => {
    const offered = new Set(["aa-bb"]);
    expect(createCourseId("aa-bb", offered)).toBe("aa-bb");
    expect(() => createCourseId("AA-BB", offered)).toThrow(InvalidCourseIdError);
    expect(() => createCourseId("bb-aa", offered)).toThrow(InvalidCourseIdError);
  });
});
