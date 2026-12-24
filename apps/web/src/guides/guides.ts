import {
  grammarFileSchema,
  guideFileSchema,
  type GrammarFile,
  type Guide,
  type GuideFile,
} from "@verbysia/contracts";

import { COURSES } from "../course/courses.js";

/**
 * The public guides (content/guides), bundled with the grammar topics they show. Only the guide
 * pages import this module, and they are lazy routes, so no other page downloads it.
 */
const guideFiles = import.meta.glob<unknown>("../../../../content/guides/*.json", {
  eager: true,
  import: "default",
});
const topicFiles = import.meta.glob<unknown>("../../../../content/languages/*/grammar/*.json", {
  eager: true,
  import: "default",
});

export const GUIDE_FILES: readonly GuideFile[] = Object.values(guideFiles).map((file) =>
  guideFileSchema.parse(file),
);

export function guidesOf(courseId: string): GuideFile {
  const file = GUIDE_FILES.find((candidate) => candidate.courseId === courseId);
  if (!file) throw new Error(`content/guides has no file for course ${courseId}.`);
  return file;
}

/** The course's languages, for `lang` attributes and search metadata. */
export function guideLanguages(file: GuideFile): { taught: string; instruction: string } {
  const course = COURSES.find((candidate) => candidate.id === file.courseId);
  if (!course) throw new Error(`content/guides names an unknown course: ${file.courseId}.`);
  return { taught: course.language, instruction: course.instruction };
}

/** Everything a guide explains: its grammar topic's sections, then its own. */
export function sectionsOf(guide: Guide): GrammarFile["sections"] {
  const own = guide.sections ?? [];
  if (guide.topicId === undefined) return own;
  const file = Object.entries(topicFiles).find(([path]) => path.endsWith(`/${guide.topicId}.json`));
  const topic = grammarFileSchema.parse(file?.[1]);
  if (topic.status !== "published") {
    throw new Error(`The guide ${guide.slug} shows ${topic.id}, which is not published.`);
  }
  return [...topic.sections, ...own];
}

/** Search metadata of every guide page, for the server (contracts `prerenderedSiteSchema`). */
export function guidePages() {
  return GUIDE_FILES.flatMap((file) => {
    const { instruction } = guideLanguages(file);
    const shared = { language: instruction, updated: file.updated };
    return [
      {
        ...shared,
        path: file.basePath,
        title: file.index.metaTitle,
        description: file.index.metaDescription,
        breadcrumb: file.index.breadcrumb,
      },
      ...file.guides.map((guide) => ({
        ...shared,
        path: `${file.basePath}/${guide.slug}`,
        title: guide.metaTitle,
        description: guide.metaDescription,
        breadcrumb: guide.breadcrumb,
        parent: { path: file.basePath, name: file.index.breadcrumb },
      })),
    ];
  });
}
