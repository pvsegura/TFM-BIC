import { useCurrentUser } from "../hooks/use-current-user.js";
import { updateProfile } from "../services/profile-api.js";
import { type Course, courseHome, rememberCourse } from "./courses.js";

/**
 * Switching course: the account (when signed in) and this browser remember the new course, then
 * the page reloads into it — content, menus and interface language all change at once. `target`
 * defaults to the course's home page. Saving to the account is best effort: the switch still
 * happens if it fails, and the next page load records the course (use-course-account-sync.ts).
 */
export function useSwitchCourse(): (course: Course, target?: string) => Promise<void> {
  const { data: currentUser } = useCurrentUser();
  return async (course, target) => {
    if (currentUser) {
      try {
        await updateProfile({ courseId: course.id });
      } catch {
        // Recorded on the next load instead.
      }
    }
    rememberCourse(course.id);
    window.location.assign(target ?? courseHome(course));
  };
}
