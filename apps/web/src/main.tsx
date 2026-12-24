// First: configures Zod for the Content-Security-Policy before any schema parses (M16).
import "./security/zod-without-eval.js";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./app.js";
import { router } from "./browser-router.js";
import {
  installGlobalErrorHandlers,
  reportClientError,
} from "./observability/client-error-reporter.js";
import { useThemeStore } from "./state/theme-store.js";
import "./styles/index.css";

// M18: errors outside React rendering (event handlers, promises) are reported too.
installGlobalErrorHandlers(window, reportClientError);

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element #root not found in index.html");
}

// The served page may already carry its content as HTML (src/prerender.tsx). It stays on screen
// until the page's own code has loaded, so the visitor never sees it go blank in between.
document.documentElement.classList.toggle("dark", useThemeStore.getState().theme === "dark");

const root = createRoot(rootElement);
function renderApp() {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

if (rootElement.hasChildNodes() && !router.state.initialized) {
  const unsubscribe = router.subscribe((state) => {
    if (!state.initialized) return;
    unsubscribe();
    renderApp();
  });
} else {
  renderApp();
}
