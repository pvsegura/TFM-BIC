import { isValidElement } from "react";
import { matchRoutes, Navigate, type RouteObject } from "react-router";
import { describe, expect, it } from "vitest";

import { ProtectedRoute } from "./components/protected-route.js";
import { RouteErrorFallback } from "./components/route-error-fallback.js";
import { TeacherRoute } from "./components/teacher-route.js";
import { routes } from "./router.js";

function match(path: string) {
  return matchRoutes(routes, path) ?? [];
}

function leafPath(path: string) {
  return match(path).at(-1)?.route.path;
}

function isBehindLogin(path: string) {
  return match(path).some(
    ({ route }) => isValidElement(route.element) && route.element.type === ProtectedRoute,
  );
}

function isTeacherOnly(path: string) {
  return match(path).some(
    ({ route }) => isValidElement(route.element) && route.element.type === TeacherRoute,
  );
}

describe("routes", () => {
  it("serves the teacher dashboard pages behind both the login and the teacher guard", () => {
    expect(leafPath("/teacher")).toBe("teacher");
    expect(leafPath("/teacher/students/abc")).toBe("teacher/students/:studentId");
    for (const path of ["/teacher", "/teacher/students/abc"]) {
      expect(isBehindLogin(path)).toBe(true);
      expect(isTeacherOnly(path)).toBe(true);
    }
    expect(isTeacherOnly("/dashboard")).toBe(false);
  });

  it("does not use the teacher dashboard API path for a page (no proxy bypass needed)", () => {
    expect(leafPath("/teacher-dashboard/overview")).toBe("*");
  });

  it("serves the real dashboard and achievements pages, behind the login route", () => {
    expect(leafPath("/dashboard")).toBe("dashboard");
    expect(leafPath("/achievements")).toBe("achievements");
    expect(isBehindLogin("/dashboard")).toBe(true);
    expect(isBehindLogin("/achievements")).toBe(true);
  });

  it("does not use an API path for the gamification pages, so no proxy bypass is needed", () => {
    // The API lives under /gamification; the pages are /dashboard and /achievements.
    expect(leafPath("/gamification/summary")).toBe("*");
  });

  it("puts the lessons list under /learn/lessons, ahead of the public /learn/:languageCode route", () => {
    expect(leafPath("/learn/lessons")).toBe("learn/lessons");
  });

  it("puts one lesson under /learn/lessons/:lessonId, ahead of the public content route", () => {
    expect(leafPath("/learn/lessons/pl-greetings")).toBe("learn/lessons/:lessonId");
  });

  it("keeps the public catalog pages where they were", () => {
    expect(leafPath("/learn")).toBe("learn/:languageCode?/:levelId?");
    expect(leafPath("/learn/pl")).toBe("learn/:languageCode?/:levelId?");
    expect(leafPath("/learn/pl/a1")).toBe("learn/:languageCode?/:levelId?");
    expect(leafPath("/learn/pl/a1/pl-greetings")).toBe("learn/:languageCode/:levelId/:contentId");
  });

  it("puts every lesson page behind the login route, and the public catalog outside it", () => {
    expect(isBehindLogin("/learn/lessons")).toBe(true);
    expect(isBehindLogin("/learn/lessons/pl-greetings")).toBe(true);
    expect(isBehindLogin("/learn/pl/a1")).toBe(false);
    expect(isBehindLogin("/login")).toBe(false);
  });

  it("does not reserve /lessons for a page: that path belongs to the API (ADR-019)", () => {
    expect(leafPath("/lessons")).toBe("*");
  });

  it("puts one exercise under /learn/exercises/:exerciseId, ahead of the public /learn/:languageCode/:levelId route", () => {
    expect(leafPath("/learn/exercises/pl-greetings-polite-hello")).toBe(
      "learn/exercises/:exerciseId",
    );
  });

  it("puts every exercise page behind the login route", () => {
    expect(isBehindLogin("/learn/exercises/pl-greetings-polite-hello")).toBe(true);
  });

  it("does not reserve /exercises for a page: that path belongs to the API (ADR-020)", () => {
    expect(leafPath("/exercises")).toBe("*");
    expect(leafPath("/exercises/pl-greetings-polite-hello")).toBe("*");
  });

  it("puts vocabulary browsing and one entry under /learn/vocabulary, ahead of the public /learn/:languageCode/:levelId route", () => {
    expect(leafPath("/learn/vocabulary")).toBe("learn/vocabulary");
    expect(leafPath("/learn/vocabulary/pl-dom")).toBe("learn/vocabulary/:vocabularyId");
  });

  it("ranks the static /learn/vocabulary/mine above the dynamic :vocabularyId route", () => {
    expect(leafPath("/learn/vocabulary/mine")).toBe("learn/vocabulary/mine");
  });

  it("puts every vocabulary page behind the login route", () => {
    expect(isBehindLogin("/learn/vocabulary")).toBe(true);
    expect(isBehindLogin("/learn/vocabulary/mine")).toBe(true);
    expect(isBehindLogin("/learn/vocabulary/pl-dom")).toBe(true);
  });

  it("does not reserve /vocabulary or /user-vocabulary for a page: those paths belong to the API (ADR-022)", () => {
    expect(leafPath("/vocabulary")).toBe("*");
    expect(leafPath("/vocabulary/pl-dom")).toBe("*");
    expect(leafPath("/user-vocabulary")).toBe("*");
  });

  it("serves the newsletter links from emails as public pages (M14)", () => {
    expect(leafPath("/newsletter/confirm")).toBe("newsletter/confirm");
    expect(leafPath("/newsletter/unsubscribe")).toBe("newsletter/unsubscribe");
    expect(isBehindLogin("/newsletter/confirm")).toBe(false);
    expect(isBehindLogin("/newsletter/unsubscribe")).toBe(false);
  });

  it("serves the privacy notice and the account-deleted page publicly (M15)", () => {
    expect(leafPath("/privacy")).toBe("privacy");
    expect(leafPath("/account-deleted")).toBe("account-deleted");
    expect(isBehindLogin("/privacy")).toBe(false);
    expect(isBehindLogin("/account-deleted")).toBe(false);
  });

  it("does not reserve /data-management for a page: that path belongs to the API (ADR-026)", () => {
    expect(leafPath("/data-management")).toBe("*");
  });
});

describe("error boundary (M18)", () => {
  it("renders the safe error fallback for any route that throws", () => {
    const [root] = routes;
    expect(isValidElement(root?.errorElement) && root.errorElement.type).toBe(RouteErrorFallback);
  });
});

describe("public homepage (M20A)", () => {
  const home = () => match("/").at(-1)?.route;

  it("serves the homepage at / as a public page, outside the login guard", () => {
    expect(home()?.index).toBe(true);
    expect(isBehindLogin("/")).toBe(false);
  });

  it("loads the course chooser (the site root) in its own chunk, so the rest of the app does not carry it", async () => {
    const lazy = home()?.lazy;
    expect(typeof lazy).toBe("function");
    const loaded = typeof lazy === "function" ? await lazy() : undefined;
    expect(loaded?.Component?.name).toBe("CourseChooserPage");
  });
});

describe("page chunks", () => {
  const leaves = (list: readonly RouteObject[]): RouteObject[] =>
    list.flatMap((route) => (route.children ? leaves(route.children) : [route]));

  it("loads every page on demand, so a first visit does not download the study pages", async () => {
    for (const route of leaves(routes)) {
      if (route.path === "*") continue;
      const isRedirect = isValidElement(route.element) && route.element.type === Navigate;
      expect(isRedirect || typeof route.lazy === "function", route.path).toBe(true);
      if (typeof route.lazy !== "function") continue;
      const loaded = await route.lazy();
      expect(typeof loaded.Component, route.path).toBe("function");
    }
  }, 60_000);
});

describe("initial load of a lazy route (M20A)", () => {
  it("has a quiet placeholder while the homepage chunk loads on a first visit", () => {
    const [root] = routes;
    expect(isValidElement(root?.hydrateFallbackElement)).toBe(true);
  });
});

describe("study sections per course (PLAN-DOS-CURSOS.md, fase 4)", () => {
  it("registers the same study pages under every course's study base", async () => {
    const { STUDY_ROUTES } = await import("./router.js");
    const { COURSES } = await import("./course/courses.js");
    const paths = (list: readonly RouteObject[]): string[] =>
      list.flatMap((route) => [route.path ?? "", ...paths(route.children ?? [])]);
    const all = paths(STUDY_ROUTES);

    for (const course of COURSES) {
      const base = course.studyBase.slice(1);
      expect(all, course.id).toContain(`${base}/lessons/:lessonId`);
      expect(all, course.id).toContain(`${base}/vocabulary/mine`);
      expect(all, course.id).toContain(`${base}/grammar/:topicId`);
    }
  });
});
