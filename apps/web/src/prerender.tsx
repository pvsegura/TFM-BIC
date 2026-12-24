import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";

import { ACTIVE_COURSE } from "./course/courses.js";
import { GUIDE_FILES } from "./guides/guides.js";
import { COURSE_LANDINGS } from "./i18n/course-landings.js";
import { m } from "./i18n/index.js";
import { routes } from "./router.js";

export { guidePages } from "./guides/guides.js";

/** The questions and answers each page shows, by path, for the server's FAQPage data. */
export function pageFaqs(): Record<string, { question: string; answer: string }[]> {
  const { pathPrefix } = ACTIVE_COURSE;
  const faqPath = pathPrefix === "" ? "/faq" : `${pathPrefix}/preguntas-frecuentes`;
  return {
    [faqPath]: m.marketing.faq.items.map(({ q, a }) => ({ question: q, answer: a })),
    ...Object.fromEntries(COURSE_LANDINGS.map((landing) => [landing.path, [...landing.faq]])),
    ...Object.fromEntries(
      GUIDE_FILES.flatMap((file) =>
        file.guides.map((guide) => [`${file.basePath}/${guide.slug}`, guide.faq]),
      ),
    ),
  };
}

/**
 * Build-time only (infrastructure/web/prerender.mjs): a page's content as HTML, exactly what the
 * browser would render for a signed-out visitor. The course — and its interface language — is
 * fixed when the modules load, so one process renders the pages of one course.
 */
export async function renderPage(path: string): Promise<string> {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`http://prerender.invalid${path}`));
  if (context instanceof Response) throw new Error(`${path} redirects; it cannot be prerendered.`);
  if (context.errors) throw new Error(`${path} failed to load.`, { cause: context.errors });
  return renderToString(
    <StrictMode>
      <QueryClientProvider client={new QueryClient()}>
        <StaticRouterProvider
          router={createStaticRouter(handler.dataRoutes, context)}
          context={context}
          hydrate={false}
        />
      </QueryClientProvider>
    </StrictMode>,
  );
}
