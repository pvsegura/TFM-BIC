import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";

import { routes } from "./router.js";

export { guidePages } from "./guides/guides.js";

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
