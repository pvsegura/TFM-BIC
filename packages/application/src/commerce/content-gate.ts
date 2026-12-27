import {
  contentAccessFor,
  courseIdOf,
  createContentId,
  createExerciseId,
  isValidContentId,
  isValidExerciseId,
  type ContentAccess,
  type ContentItem,
} from "@verbysia/domain";

import type { ContentRepository } from "../content/ports/content-repository.js";
import type { ExerciseRepository } from "../exercise/ports/exercise-repository.js";
import type { AccessPolicy } from "./access-policy.js";

export type GateDecision = "open" | "locked" | "unknown";

function accessOf(item: ContentItem): ContentAccess {
  return contentAccessFor(
    item.access,
    item.levelId,
    courseIdOf(item.languageId, item.instructionLanguage),
  );
}

/**
 * Whether a learner may open a lesson/content item or an exercise (which inherits its lesson's
 * access). `unknown` means the id names nothing — the route carries on and answers its own 404,
 * so a locked item and a missing one are never confused with each other by the gate itself.
 * `userId` null = anonymous: only free items are open.
 */
export class ContentGate {
  constructor(
    private readonly content: ContentRepository,
    private readonly exercises: ExerciseRepository,
    private readonly accessPolicy: AccessPolicy,
  ) {}

  async checkContent(userId: string | null, contentId: string): Promise<GateDecision> {
    if (!isValidContentId(contentId)) return "unknown";
    const item = await this.content.findContent(createContentId(contentId));
    if (!item) return "unknown";
    const access = accessOf(item);
    if (access.tier !== "course") return "open";
    if (userId === null) return "locked";
    return (await this.accessPolicy.canOpen(userId, access)) ? "open" : "locked";
  }

  /** Which of these lessons the learner cannot open (to mark them in a list): one licence read for all. */
  async lockedAmong(userId: string, contentIds: readonly string[]): Promise<Set<string>> {
    const userAccess = await this.accessPolicy.forUser(userId);
    const locked = new Set<string>();
    for (const contentId of contentIds) {
      if (!isValidContentId(contentId)) continue;
      const item = await this.content.findContent(createContentId(contentId));
      if (item && !userAccess.canOpen(accessOf(item))) locked.add(contentId);
    }
    return locked;
  }

  async checkExercise(userId: string | null, exerciseId: string): Promise<GateDecision> {
    if (!isValidExerciseId(exerciseId)) return "unknown";
    const exercise = await this.exercises.findById(createExerciseId(exerciseId));
    if (!exercise) return "unknown";
    return this.checkContent(userId, exercise.lessonId);
  }
}
