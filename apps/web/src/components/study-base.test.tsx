import { renderWithProviders } from "@verbysia/testing";
import { screen } from "@testing-library/react";
import { createRoutesStub, useLocation } from "react-router";
import { describe, expect, it } from "vitest";

import { ACTIVE_COURSE } from "../course/courses.js";
import { StudyBase } from "./study-base.js";

function Where() {
  const { pathname, search } = useLocation();
  return <p>at {pathname + search}</p>;
}

function renderAt(path: string) {
  const Stub = createRoutesStub([
    {
      Component: () => <StudyBase base="/other/study" />,
      children: [{ path: "/other/study/*", Component: Where }],
    },
    {
      Component: () => <StudyBase base={ACTIVE_COURSE.studyBase} />,
      children: [{ path: `${ACTIVE_COURSE.studyBase}/*`, Component: Where }],
    },
  ]);
  return renderWithProviders(<Stub initialEntries={[path]} />);
}

describe("StudyBase", () => {
  it("shows a study page under the course's own base", async () => {
    renderAt(`${ACTIVE_COURSE.studyBase}/lessons?level=a1`);

    expect(
      await screen.findByText(`at ${ACTIVE_COURSE.studyBase}/lessons?level=a1`),
    ).toBeInTheDocument();
  });

  it("moves another course's study address to the same page under this course's base", async () => {
    renderAt("/other/study/vocabulary/mine?status=learned");

    expect(
      await screen.findByText(`at ${ACTIVE_COURSE.studyBase}/vocabulary/mine?status=learned`),
    ).toBeInTheDocument();
  });

  it("drops an old link's ?language= once it has chosen the course, keeping the rest of the query", async () => {
    renderAt(`/other/study/lessons?language=${ACTIVE_COURSE.language}&level=a1`);

    expect(
      await screen.findByText(`at ${ACTIVE_COURSE.studyBase}/lessons?level=a1`),
    ).toBeInTheDocument();
  });

  it("cleans ?language= from an address already under the course's base", async () => {
    renderAt(`${ACTIVE_COURSE.studyBase}/grammar?language=${ACTIVE_COURSE.language}`);

    expect(await screen.findByText(`at ${ACTIVE_COURSE.studyBase}/grammar`)).toBeInTheDocument();
  });
});
