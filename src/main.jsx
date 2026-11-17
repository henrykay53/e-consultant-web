import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { matchRoutes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import App from "./App.jsx";
import { routes } from "./routes";

const container = document.getElementById("root");

const app = (
  <HelmetProvider>
    <StrictMode>
      <App />
    </StrictMode>
  </HelmetProvider>
);

if (container.hasChildNodes()) {
  // Production: every page arrives prerendered (scripts/prerender.mjs).
  // Hydrating keeps that HTML on screen and simply makes it interactive.
  // The old createRoot().render() threw it away, showed a loading spinner
  // until the page's code arrived, then drew the page again, which was
  // the main source of layout shift (CLS) and the slow LCP.
  //
  // Start fetching this page's code before hydrating so it is ready as
  // soon as possible. If it is not, React keeps the server HTML in place
  // until it is; it never falls back to the spinner during hydration.
  const match = matchRoutes(routes, window.location.pathname);
  const route = match?.[match.length - 1]?.route;
  Promise.resolve(route?.importer?.())
    .catch(() => {})
    .finally(() => hydrateRoot(container, app));
} else {
  // Dev server: index.html has an empty root.
  createRoot(container).render(app);
}
