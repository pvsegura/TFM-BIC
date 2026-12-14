import {
  GetCurrentStudentProfileUseCase,
  UpdateCurrentStudentProfileUseCase,
} from "@verbysia/application";

import type { ProfileDependencies } from "./profile-dependencies.js";

export interface ProfileUseCases {
  getCurrentProfile: GetCurrentStudentProfileUseCase;
  updateCurrentProfile: UpdateCurrentStudentProfileUseCase;
}

/** Composition-root wiring only — see profile-dependencies.ts. */
export function createProfileUseCases(
  deps: ProfileDependencies,
  /** The ids of the courses offered (content/courses.json); the only ones a profile can save. */
  offeredCourses: ReadonlySet<string> = new Set(),
): ProfileUseCases {
  return {
    getCurrentProfile: new GetCurrentStudentProfileUseCase(deps.profileRepository),
    updateCurrentProfile: new UpdateCurrentStudentProfileUseCase(
      deps.profileRepository,
      offeredCourses,
    ),
  };
}
