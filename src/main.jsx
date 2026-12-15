import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Fonts ship with the site (latin only), so text never jumps from a fallback.
import "@fontsource/bagel-fat-one/latin-400.css";
import "@fontsource/gaegu/latin-400.css";
import "@fontsource/gaegu/latin-700.css";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/dm-sans/wght-italic.css";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
