"use strict";
/*
 * Reads a .env file (one KEY=VALUE per line) without extra packages.
 * Values that are already set as real environment variables win, so a server
 * can use its own secret store instead of a .env file.
 */
const fs = require("fs");

function parseEnv(text) {
  const out = {};
  String(text).replace(/^﻿/, "").split(/\r?\n/).forEach((raw) => {
    let line = raw.trim();
    if (!line || line.startsWith("#")) return;
    if (line.startsWith("export ")) line = line.slice(7).trim();
    const eq = line.indexOf("=");
    if (eq < 1) return;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    const quoted = val.length >= 2 && ((val[0] === '"' && val.endsWith('"')) || (val[0] === "'" && val.endsWith("'")));
    if (quoted) val = val.slice(1, -1);
    else {
      const hash = val.indexOf(" #");
      if (hash >= 0) val = val.slice(0, hash).trim();
    }
    if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) out[key] = val;
  });
  return out;
}

function loadEnvFile(file) {
  let text;
  try { text = fs.readFileSync(file, "utf8"); } catch (e) { return { found: false, keys: [] }; }
  const vals = parseEnv(text);
  Object.keys(vals).forEach((k) => {
    if (process.env[k] === undefined || process.env[k] === "") process.env[k] = vals[k];
  });
  return { found: true, keys: Object.keys(vals) };
}

module.exports = { parseEnv, loadEnvFile };
