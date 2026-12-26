import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import "./styles/global.css";


// After a new deploy, an open tab can ask for page files that no longer exist.
// Reload to pick up the new version, at most once every 10 seconds.
window.addEventListener("vite:preloadError", (event) => {
  const last = Number(sessionStorage.getItem("chunk-reload-at"));
  if (Date.now() - last < 10_000) return;
  sessionStorage.setItem("chunk-reload-at", String(Date.now()));
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
