// Builds public/app.js from the source in src/ (only needed after changing the source).
// Usage: npm install   (once, installs esbuild and React)
//        npm run build
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

await build({
  entryPoints: [path.join(root, "src", "main.jsx")],
  outfile: path.join(root, "public", "app.js"),
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2019",
  loader: { ".jsx": "jsx" },
  jsx: "transform",
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "eof",
  logLevel: "warning",
});
console.log("public/app.js gebouwd");
