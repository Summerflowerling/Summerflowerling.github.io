import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/global.css";

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const syncMotion = () => {
  document.documentElement.classList.toggle("motion", !motion.matches);
};
syncMotion();
motion.addEventListener("change", syncMotion);

const root = document.getElementById("root");
if (!root) throw new Error("Root element missing");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
