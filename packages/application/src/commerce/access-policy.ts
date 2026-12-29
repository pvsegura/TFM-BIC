import {
  canAccess,
  hasPremium,
  ownsLevel,
  type ContentAccess,
  type LanguageId,
  type LevelId,
  type LicenceRecord,
} from "@verbysia/domain";

import type { Clock } from "../ports/clock.js";
import type { LicenceRepository } from "./ports.js";

/**
 * Which course teaches a language (courses.json). Each language belongs to one course, so a
 * vocabulary entry or a memory card — which know only their language — find their course here.
 */
export type CourseOfLanguage = (languageId: LanguageId) => string | undefined;

const NO_COURSES: CourseOfLanguage = () => undefined;

/**
 * The single server-side gate for paid content: every use case that hands out premium material
 * asks this, with the user id taken from the session. Licences are read fresh per request, so a
 * refund or an expired subscription stops access immediately. Every licence opens one course only.
 */
export class AccessPolicy {
  constructor(
    private readonly licences: LicenceRepository,
    private readonly clock: Clock,
    private readonly courseOf: CourseOfLanguage = NO_COURSES,
  ) {}

  async canOpen(userId: string, access: ContentAccess): Promise<boolean> {
    if (access.tier !== "course") return true;
    return canAccess(await this.licences.listByUser(userId), access, this.clock.now());
  }

  /** One read for many checks (e.g. filtering a list of vocabulary entries). */
  async forUser(userId: string): Promise<UserAccess> {
    return new UserAccess(await this.licences.listByUser(userId), this.clock.now(), this.courseOf);
  }
}

export class UserAccess {
  constructor(
    readonly licences: readonly LicenceRecord[],
    private readonly now: Date,
    /** The course of a language, for content that knows only its language. */
    readonly courseOf: CourseOfLanguage = NO_COURSES,
  ) {}

  canOpen(access: ContentAccess): boolean {
    return canAccess(this.licences, access, this.now);
  }

  /** Whether this level was bought on its own (or in a pack): what the books' PDFs ask for. */
  ownsLevel(courseId: string, levelId: LevelId): boolean {
    return ownsLevel(this.licences, courseId, levelId, this.now);
  }

  /** Whether Premium covers the course that teaches this language. */
  premiumIn(languageId: LanguageId): boolean {
    return hasPremium(this.licences, this.now, this.courseOf(languageId));
  }
}
