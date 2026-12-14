# Polish — A1

`content/` holds the published items, one JSON file per item, named by its id
(`pl-es-...json`). Their order is the explicit `order` field, not the file name. See
[content-architecture.md](../../../../../docs/architecture/content-architecture.md).

`exercises/` holds practice exercises (multiple choice, text answer, true/false), each named by
its id and tied to one of the lessons above by `lessonId`. Every fact in an exercise is taken from its lesson.
