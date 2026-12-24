import { createBrowserRouter } from "react-router";

import { routes } from "./router.js";

/** The browser's router. Apart from the routes, which the prerender (no browser) also uses. */
export const router = createBrowserRouter(routes);
