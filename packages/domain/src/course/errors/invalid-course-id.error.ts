/** Deliberately omits the rejected value — it is client-controlled input. */
export class InvalidCourseIdError extends Error {
  constructor() {
    super("Not a course Verbysia offers.");
    this.name = "InvalidCourseIdError";
  }
}
