/* Entry point of the Fontys web version.
   Settings come from <meta> tags in public/index.html, so ICT can change paths without rebuilding. */
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./Fontys_TGO_Designcoach.jsx";

function meta(name, fallback) {
  const el = document.querySelector('meta[name="' + name + '"]');
  const v = el && el.getAttribute("content");
  return v && v.trim() ? v.trim() : fallback;
}

window.TGO_DC_SERVER = {
  api: meta("designcoach-api", "api/coach"),
  pdfjs: meta("designcoach-pdfjs", "vendor/pdfjs/pdf.min.js"),
  pdfjsWorker: meta("designcoach-pdfjs-worker", "vendor/pdfjs/pdf.worker.min.js"),
};

createRoot(document.getElementById("root")).render(<App />);
