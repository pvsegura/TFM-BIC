import type {
  ExerciseListResponse,
  LanguagesResponse,
  LessonCompletionResponse,
  LessonProgressResponse,
  LessonResponse,
} from "@verbysia/contracts";
import { renderWithProviders } from "@verbysia/testing";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode } from "react";
import { createRoutesStub } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ApiError } from "../services/api-error.js";
import * as authApi from "../services/auth-api.js";
import * as catalogApi from "../services/catalog-api.js";
import * as exercisesApi from "../services/exercises-api.js";
import * as lessonsApi from "../services/lessons-api.js";
import { LessonPage } from "./lesson-page.js";

const NOT_STARTED: LessonProgressResponse = {
  status: "not_started",
  startedAt: null,
  completedAt: null,
};
const IN_PROGRESS: LessonProgressResponse = {
  status: "in_progress",
  startedAt: "2026-01-01T10:00:00.000Z",
  completedAt: null,
};
const COMPLETED: LessonProgressResponse = {
  status: "completed",
  startedAt: "2026-01-01T10:00:00.000Z",
  completedAt: "2026-01-01T10:05:00.000Z",
};
const COMPLETION: LessonCompletionResponse = {
  ...COMPLETED,
  rewards: { pointsAwarded: 0, achievementsUnlocked: [] },
};

function lesson(progress: LessonProgressResponse = NOT_STARTED) {
  return {
    id: "pl-greetings",
    languageId: "pl",
    levelId: "a1",
    title: "Greetings and goodbyes",
    description: "Say hello.",
    order: 10,
    instructionLanguage: "en",
    progress,
    blocks: [
      { type: "explanation", text: "Polish has formal and informal greetings." },
      { type: "example", text: "Cześć!", translation: "Hi!", note: "Informal." },
      { type: "dialogue", lines: [{ speaker: "Anna", text: "Cześć!", translation: "Hi!" }] },
    ],
  } as unknown as LessonResponse;
}

const LANGUAGES = {
  languages: [
    { code: "pl", name: "Polish", nativeName: "polski", locale: "pl-PL", direction: "ltr" },
  ],
} as unknown as LanguagesResponse;

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

function renderAt(path: string, { strict = false } = {}) {
  const Stub = createRoutesStub([
    { path: "/learn/lessons/:lessonId", Component: LessonPage },
    { path: "/learn/lessons", Component: () => <p>Lessons page</p> },
  ]);
  const ui = <Stub initialEntries={[path]} />;
  return renderWithProviders(strict ? <StrictMode>{ui}</StrictMode> : ui);
}

const NO_EXERCISES = {
  exercises: [],
  progress: { total: 0, answered: 0 },
} as unknown as ExerciseListResponse;

const TWO_EXERCISES = {
  exercises: [
    {
      id: "pl-greetings-polite-hello",
      lessonId: "pl-greetings",
      languageId: "pl",
      levelId: "a1",
      type: "multiple-choice",
      order: 10,
      prompt: "Which greeting is polite?",
      instructionLanguage: "en",
      result: { status: "correct", attemptCount: 1, lastAnsweredAt: "2026-01-01T10:00:00.000Z" },
    },
    {
      id: "pl-greetings-good-night",
      lessonId: "pl-greetings",
      languageId: "pl",
      levelId: "a1",
      type: "text-answer",
      order: 20,
      prompt: "Type the Polish for: Good night.",
      instructionLanguage: "en",
      result: { status: "unanswered", attemptCount: 0, lastAnsweredAt: null },
    },
  ],
  progress: { total: 2, answered: 1 },
} as unknown as ExerciseListResponse;

function mockApi(initial: LessonProgressResponse = NOT_STARTED) {
  vi.spyOn(catalogApi, "fetchLanguages").mockResolvedValue(LANGUAGES);
  vi.spyOn(exercisesApi, "fetchLessonExercises").mockResolvedValue(NO_EXERCISES);
  return {
    lesson: vi.spyOn(lessonsApi, "fetchLesson").mockResolvedValue(lesson(initial)),
    start: vi.spyOn(lessonsApi, "startLesson").mockResolvedValue(IN_PROGRESS),
    complete: vi.spyOn(lessonsApi, "completeLesson").mockResolvedValue(COMPLETION),
  };
}

beforeEach(() => {
  vi.spyOn(authApi, "fetchCurrentUser").mockResolvedValue(null);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("LessonPage: showing the lesson (/learn/lessons/:lessonId)", () => {
  it("renders the lesson's title, description and every block through the safe block components", async () => {
    mockApi(IN_PROGRESS);
    renderAt("/learn/lessons/pl-greetings");

    expect(
      await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Say hello.")).toBeInTheDocument();
    expect(screen.getByText("Polish has formal and informal greetings.")).toBeInTheDocument();
    expect(screen.getAllByText("Cześć!").length).toBeGreaterThan(0);
    expect(screen.getByText("Informal.")).toBeInTheDocument();
    expect(screen.getByText("Anna")).toBeInTheDocument();
  });

  it("requests the lesson named in the address", async () => {
    const api = mockApi(IN_PROGRESS);
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    expect(api.lesson).toHaveBeenCalledWith("pl-greetings");
  });

  it("tags the learned-language text with the locale and direction from the catalog", async () => {
    mockApi(IN_PROGRESS);
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    await waitFor(() => {
      expect(screen.getAllByText("Cześć!")[0]).toHaveAttribute("lang", "pl-PL");
    });
    expect(screen.getAllByText("Cześć!")[0]).toHaveAttribute("dir", "ltr");
  });

  it("still shows the lesson if the language catalog cannot be loaded", async () => {
    vi.spyOn(catalogApi, "fetchLanguages").mockRejectedValue(new ApiError("boom", 500));
    vi.spyOn(lessonsApi, "fetchLesson").mockResolvedValue(lesson(IN_PROGRESS));
    renderAt("/learn/lessons/pl-greetings");

    expect(
      await screen.findByText("Polish has formal and informal greetings."),
    ).toBeInTheDocument();
  });

  it("links back to the lessons of the lesson's own language and level", async () => {
    mockApi(IN_PROGRESS);
    renderAt("/learn/lessons/pl-greetings");

    expect(await screen.findByRole("link", { name: "Wróć do lekcji" })).toHaveAttribute(
      "href",
      "/learn/lessons?language=pl&level=a1",
    );
  });

  it("shows a loading message, not a missing lesson, while the lesson loads", () => {
    vi.spyOn(catalogApi, "fetchLanguages").mockResolvedValue(LANGUAGES);
    vi.spyOn(lessonsApi, "fetchLesson").mockReturnValue(new Promise(() => undefined));
    renderAt("/learn/lessons/pl-greetings");

    expect(screen.getByRole("status")).toHaveTextContent("Wczytywanie lekcji…");
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.queryByText(/not found/i)).not.toBeInTheDocument();
  });
});

describe("LessonPage: opening starts the lesson", () => {
  it("records that the student opened a lesson they had not started, once", async () => {
    const api = mockApi(NOT_STARTED);
    renderAt("/learn/lessons/pl-greetings");

    await waitFor(() => {
      expect(api.start).toHaveBeenCalledWith("pl-greetings");
    });
    expect(api.start).toHaveBeenCalledTimes(1);
  });

  it("does so once even when React runs effects twice (StrictMode)", async () => {
    const api = mockApi(NOT_STARTED);
    renderAt("/learn/lessons/pl-greetings", { strict: true });
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    await waitFor(() => {
      expect(api.start).toHaveBeenCalled();
    });
    expect(api.start).toHaveBeenCalledTimes(1);
  });

  it("shows the state the server persisted once it has started", async () => {
    mockApi(NOT_STARTED);
    renderAt("/learn/lessons/pl-greetings");

    expect(await screen.findByText("W trakcie")).toBeVisible();
  });

  it.each([
    ["in progress", IN_PROGRESS],
    ["completed", COMPLETED],
  ])("does not start a lesson that is already %s", async (_name, progress) => {
    const api = mockApi(progress);
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    expect(api.start).not.toHaveBeenCalled();
  });

  it("does not complete the lesson by opening it", async () => {
    const api = mockApi(NOT_STARTED);
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    expect(api.complete).not.toHaveBeenCalled();
  });

  it("keeps the lesson readable, with no error, when recording the start fails", async () => {
    const api = mockApi(NOT_STARTED);
    api.start.mockRejectedValue(
      new ApiError("Coś poszło nie tak. Spróbuj ponownie za chwilę.", 500),
    );
    renderAt("/learn/lessons/pl-greetings");

    expect(await screen.findByText("Polish has formal and informal greetings.")).toBeVisible();
    await waitFor(() => {
      expect(api.start).toHaveBeenCalled();
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

describe("LessonPage: completing", () => {
  it("completes only when the student uses the button, then confirms and keeps the content", async () => {
    const user = userEvent.setup();
    const api = mockApi(IN_PROGRESS);
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });
    expect(api.complete).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Ukończ lekcję" }));

    expect(api.complete).toHaveBeenCalledWith("pl-greetings");
    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Lekcja ukończona");
    });
    expect(screen.queryByRole("button", { name: "Ukończ lekcję" })).not.toBeInTheDocument();
    expect(screen.getByText("Polish has formal and informal greetings.")).toBeVisible();
    expect(screen.getAllByText("Ukończona").length).toBeGreaterThan(0);
  });

  it("shows what completing earned, as the server reported it, in the completion message", async () => {
    const user = userEvent.setup();
    const api = mockApi(IN_PROGRESS);
    api.complete.mockResolvedValue({
      ...COMPLETED,
      rewards: {
        pointsAwarded: 75,
        achievementsUnlocked: [
          {
            key: "first-lesson",
            title: "First lesson",
            description: "Complete your first lesson.",
            iconId: "book",
            rewardPoints: 50,
          },
        ],
      },
    });
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    await user.click(screen.getByRole("button", { name: "Ukończ lekcję" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Lekcja ukończona");
    });
    expect(screen.getByRole("status")).toHaveTextContent("+75 punktów");
    expect(screen.getByRole("status")).toHaveTextContent("Zdobyte osiągnięcie: First lesson");
  });

  it("shows no reward for a lesson that was already completed", async () => {
    mockApi(COMPLETED);
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    expect(screen.queryByTestId("reward-notice")).not.toBeInTheDocument();
  });

  it("disables the button while saving so the request cannot be sent twice", async () => {
    const user = userEvent.setup();
    const api = mockApi(IN_PROGRESS);
    const pending = deferred<LessonCompletionResponse>();
    api.complete.mockReturnValue(pending.promise);
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    await user.click(screen.getByRole("button", { name: "Ukończ lekcję" }));
    const saving = await screen.findByRole("button", { name: "Zapisywanie…" });
    await user.click(saving);
    await user.dblClick(saving);

    expect(saving).toBeDisabled();
    expect(api.complete).toHaveBeenCalledTimes(1);
    pending.resolve(COMPLETION);
    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Lekcja ukończona");
    });
  });

  it("shows an alert when saving fails, keeps the lesson not completed, and allows a retry", async () => {
    const user = userEvent.setup();
    const api = mockApi(IN_PROGRESS);
    api.complete.mockRejectedValueOnce(
      new ApiError("Coś poszło nie tak. Spróbuj ponownie za chwilę.", 500),
    );
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    await user.click(screen.getByRole("button", { name: "Ukończ lekcję" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Nie udało się zapisać postępu. Spróbuj ponownie.",
    );
    expect(screen.queryByText(/Lekcja ukończona/)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Ukończ lekcję" }));

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Lekcja ukończona");
    });
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("does not show the server's error text to the student", async () => {
    const user = userEvent.setup();
    const api = mockApi(IN_PROGRESS);
    api.complete.mockRejectedValue(new ApiError("Lesson not found.", 404));
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    await user.click(screen.getByRole("button", { name: "Ukończ lekcję" }));

    expect(await screen.findByRole("alert")).not.toHaveTextContent("Lesson not found.");
  });

  it("opens an already completed lesson as completed, with no completion button", async () => {
    mockApi(COMPLETED);
    renderAt("/learn/lessons/pl-greetings");

    await waitFor(() => {
      expect(screen.getByRole("status")).toHaveTextContent("Lekcja ukończona");
    });
    expect(screen.queryByRole("button", { name: "Ukończ lekcję" })).not.toBeInTheDocument();
  });
});

describe("LessonPage: not found and errors", () => {
  it("says paid content is locked and leads to the prices, with no retry", async () => {
    vi.spyOn(catalogApi, "fetchLanguages").mockResolvedValue(LANGUAGES);
    vi.spyOn(lessonsApi, "fetchLesson").mockRejectedValue(new ApiError("Locked.", 403));
    renderAt("/learn/lessons/pl-greetings");

    expect(
      await screen.findByRole("heading", { name: "Ta lekcja jest częścią płatnego kursu" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Zobacz cennik" })).toHaveAttribute("href", "/cennik");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it.each([
    ["not found", 404],
    ["a malformed id", 400],
  ])("shows a safe not-found state for %s, with a way back", async (_name, status) => {
    vi.spyOn(catalogApi, "fetchLanguages").mockResolvedValue(LANGUAGES);
    vi.spyOn(lessonsApi, "fetchLesson").mockRejectedValue(
      new ApiError("Lesson not found.", status),
    );
    renderAt("/learn/lessons/whatever");

    expect(await screen.findByText("Nie znaleziono lekcji")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Wróć do lekcji" })).toHaveAttribute(
      "href",
      "/learn/lessons",
    );
  });

  it("never echoes the requested id when the lesson is not found", async () => {
    vi.spyOn(catalogApi, "fetchLanguages").mockResolvedValue(LANGUAGES);
    vi.spyOn(lessonsApi, "fetchLesson").mockRejectedValue(new ApiError("Lesson not found.", 404));
    renderAt("/learn/lessons/secret-draft-lesson");

    await screen.findByText("Nie znaleziono lekcji");

    expect(screen.queryByText(/secret-draft-lesson/)).not.toBeInTheDocument();
  });

  it("does not try to start or complete a lesson it could not load", async () => {
    const api = mockApi();
    api.lesson.mockRejectedValue(new ApiError("Lesson not found.", 404));
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByText("Nie znaleziono lekcji");

    expect(api.start).not.toHaveBeenCalled();
    expect(api.complete).not.toHaveBeenCalled();
  });

  it("shows an error with a retry for a failure that is worth retrying", async () => {
    const user = userEvent.setup();
    const api = mockApi(IN_PROGRESS);
    api.lesson.mockRejectedValueOnce(
      new ApiError("Coś poszło nie tak. Spróbuj ponownie za chwilę.", 500),
    );
    renderAt("/learn/lessons/pl-greetings");

    expect(await screen.findByRole("alert")).toHaveTextContent("Nie udało się wczytać lekcji");
    await user.click(screen.getByRole("button", { name: "Spróbuj ponownie" }));

    expect(
      await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" }),
    ).toBeInTheDocument();
    expect(api.lesson).toHaveBeenCalledTimes(2);
  });
});

describe("LessonPage: practice (M7)", () => {
  it("lists the lesson's exercises with the student's results, after the lesson and before completion", async () => {
    mockApi(IN_PROGRESS);
    vi.mocked(exercisesApi.fetchLessonExercises).mockResolvedValue(TWO_EXERCISES);
    renderAt("/learn/lessons/pl-greetings");

    expect(await screen.findByRole("heading", { level: 2, name: "Ćwiczenia" })).toBeInTheDocument();
    expect(screen.getByText("Rozwiązane ćwiczenia: 1 z 2")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ćwicz ponownie: ćwiczenie 1" })).toHaveAttribute(
      "href",
      "/learn/exercises/pl-greetings-polite-hello",
    );
    expect(screen.getByRole("link", { name: "Zacznij ćwiczenie 2" })).toBeInTheDocument();
  });

  it("asks for the exercises of the lesson being read", async () => {
    mockApi(IN_PROGRESS);
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    await waitFor(() => {
      expect(exercisesApi.fetchLessonExercises).toHaveBeenCalledWith("pl-greetings");
    });
  });

  it("shows no practice section for a lesson without exercises", async () => {
    mockApi(IN_PROGRESS);
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByRole("heading", { level: 1, name: "Greetings and goodbyes" });

    await waitFor(() => {
      expect(exercisesApi.fetchLessonExercises).toHaveBeenCalled();
    });
    expect(screen.queryByRole("heading", { name: "Ćwiczenia" })).not.toBeInTheDocument();
  });

  it("keeps the lesson readable and completable when its exercises cannot be loaded", async () => {
    mockApi(IN_PROGRESS);
    vi.mocked(exercisesApi.fetchLessonExercises).mockRejectedValue(
      new ApiError("Coś poszło nie tak. Spróbuj ponownie za chwilę.", 500),
    );
    renderAt("/learn/lessons/pl-greetings");

    expect(await screen.findByRole("alert")).toHaveTextContent("Nie udało się wczytać ćwiczeń");
    expect(screen.getByRole("heading", { level: 1, name: "Greetings and goodbyes" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Ukończ lekcję" })).toBeEnabled();
  });

  it("does not complete the lesson when exercises are answered or listed: completion stays its own action", async () => {
    const api = mockApi(IN_PROGRESS);
    vi.mocked(exercisesApi.fetchLessonExercises).mockResolvedValue({
      ...TWO_EXERCISES,
      progress: { total: 2, answered: 2 },
    });
    renderAt("/learn/lessons/pl-greetings");
    await screen.findByText("Odpowiedziałeś na wszystkie ćwiczenia.");

    expect(api.complete).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Ukończ lekcję" })).toBeInTheDocument();
  });
});
