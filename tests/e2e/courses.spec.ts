import { expect, test, type Page } from "@playwright/test";

import { PASSWORD } from "./helpers/config.js";
import { registerAndVerifyUser, uniqueEmail } from "./helpers/register-and-verify.js";

/**
 * Two courses, one site (docs/product/verbysia/PLAN-DOS-CURSOS.md, fase 7): whichever door a
 * learner comes in by, every study page asks the API for that course's content only, and an
 * address of the other course takes them back to their own.
 *
 * "Asks for that course's content" is checked on the wire: every API request that names a
 * `language` (and, when it does, an `instruction`) must name the course's own pair.
 */

interface CourseDoor {
  name: string;
  home: string;
  studyBase: string;
  badge: RegExp;
  language: string;
  instruction: string;
}

const SPANISH_FOR_POLES: CourseDoor = {
  name: "Spanish for Polish speakers",
  home: "/hiszpanski",
  studyBase: "/learn",
  badge: /Hiszpański dla Polaków/,
  language: "es",
  instruction: "pl",
};

const POLISH_FOR_SPANIARDS: CourseDoor = {
  name: "Polish for Spanish speakers",
  home: "/es/curso-de-polaco",
  studyBase: "/es/aprender",
  badge: /Polaco para hispanohablantes/,
  language: "pl",
  instruction: "es",
};

/** The dev server compiles each page on its first visit; several workers at once make that slow. */
test.describe.configure({ timeout: 120_000 });

const STUDY_SECTIONS = ["/lessons", "/vocabulary", "/grammar", "/phonetics", "/verbs"];

/** A fresh verified account, signed in on the page's own cookie jar (through the dev proxy). */
async function signIn(page: Page, prefix: string): Promise<void> {
  const email = uniqueEmail(prefix);
  await registerAndVerifyUser(page.request, email, PASSWORD);
  const response = await page.request.post("/auth/login", { data: { email, password: PASSWORD } });
  expect(response.ok()).toBe(true);
}

/** Every `language` / `instruction` pair the page asks the API for while `run` goes on. */
async function languagesAskedFor(
  page: Page,
  run: () => Promise<void>,
): Promise<{ language: string; instruction: string | null; url: string }[]> {
  const asked: { language: string; instruction: string | null; url: string }[] = [];
  const listener = (request: { url: () => string }) => {
    const url = new URL(request.url());
    const language = url.searchParams.get("language");
    if (language !== null) {
      asked.push({ language, instruction: url.searchParams.get("instruction"), url: url.pathname });
    }
  };
  page.on("request", listener);
  try {
    await run();
  } finally {
    page.off("request", listener);
  }
  return asked;
}

for (const course of [SPANISH_FOR_POLES, POLISH_FOR_SPANIARDS]) {
  test.describe(`entering by the door of ${course.name}`, () => {
    test("every study section asks only for this course's content", async ({ page }) => {
      await signIn(page, `course-${course.language}`);
      await page.goto(course.home, { waitUntil: "domcontentloaded" });

      const asked = await languagesAskedFor(page, async () => {
        for (const section of STUDY_SECTIONS) {
          await page.goto(`${course.studyBase}${section}`, { waitUntil: "domcontentloaded" });
          await expect(page).toHaveURL(new RegExp(`${course.studyBase}${section}$`));
          await expect(page.getByText(course.badge).first()).toBeVisible();
          await expect(page.locator("main")).toBeVisible();
          await page.waitForLoadState("networkidle");
        }
      });

      expect(asked.length).toBeGreaterThan(0);
      for (const request of asked) {
        expect(request, `${request.url} asked for another course`).toMatchObject({
          language: course.language,
        });
        if (request.instruction !== null) {
          expect(request.instruction, `${request.url} asked for another course`).toBe(
            course.instruction,
          );
        }
      }
    });
  });
}

test.describe("addresses of the other course", () => {
  test("a Polish-course learner opening /learn/… lands on the same page of their own course", async ({
    page,
  }) => {
    await signIn(page, "course-cross");
    await page.goto(POLISH_FOR_SPANIARDS.home, { waitUntil: "domcontentloaded" });

    await page.goto("/learn/vocabulary", { waitUntil: "domcontentloaded" });

    await expect(page).toHaveURL(/\/es\/aprender\/vocabulary$/);
    await expect(page.getByText(POLISH_FOR_SPANIARDS.badge).first()).toBeVisible();
  });

  test("an old /learn/…?language=pl link opens the Polish course, without the old parameter", async ({
    page,
  }) => {
    await signIn(page, "course-legacy");

    await page.goto("/learn/verbs?language=pl", { waitUntil: "domcontentloaded" });

    await expect(page).toHaveURL(/\/es\/aprender\/verbs$/);
    await expect(page.getByText(POLISH_FOR_SPANIARDS.badge).first()).toBeVisible();
    await expect(page.getByText("iść / pójść")).toBeVisible();
  });

  test("the Polish verbs never appear in the Spanish course, nor the Spanish verbs in the Polish one", async ({
    page,
  }) => {
    await signIn(page, "course-verbs");

    await page.goto(`${SPANISH_FOR_POLES.home}`, { waitUntil: "domcontentloaded" });
    await page.goto("/learn/verbs", { waitUntil: "domcontentloaded" });
    await expect(page.getByText(SPANISH_FOR_POLES.badge).first()).toBeVisible();
    await expect(page.getByText("hacer", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("iść / pójść")).toHaveCount(0);

    await page.goto(`${POLISH_FOR_SPANIARDS.home}`, { waitUntil: "domcontentloaded" });
    await page.goto("/es/aprender/verbs", { waitUntil: "domcontentloaded" });
    await expect(page.getByText("iść / pójść")).toBeVisible();
    await expect(page.getByText("hacer", { exact: true })).toHaveCount(0);
  });
});
