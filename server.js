#!/usr/bin/env node
"use strict";
/*
 * TGO Designcoach – server (Node.js 18 or newer, no extra packages needed)
 *   - shows the Designcoach (folder public/)
 *   - POST /api/coach  passes coach questions on to the Fontys AI gateway (see relay.js)
 *   - GET  /api/health shows whether the AI connection is set up (never the key)
 * Settings: .env in this folder, or real environment variables (those win).
 * Start: node server.js   (add --open to open the browser)
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { spawn } = require("child_process");
const { loadEnvFile } = require("./env");
const relay = require("./relay");

const VERSION = "3.1.1";
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, "public");
const envInfo = loadEnvFile(path.join(ROOT, ".env"));

let cfg;
try { cfg = relay.settings(process.env); } catch (e) {
  console.error("Fout in de instellingen: " + e.message);
  process.exit(1);
}

const num = (v, d) => { const n = Number(v); return v !== undefined && String(v).trim() !== "" && Number.isFinite(n) ? n : d; };
const PORT = num(process.env.PORT, 3000);
const HOST = String(process.env.HOST || "127.0.0.1").trim();
const USER_HEADER = String(process.env.USER_HEADER || "").trim().toLowerCase();
const REQUIRE_USER = /^(1|true|yes|ja)$/i.test(String(process.env.REQUIRE_USER || "").trim());
// Public address(es) of the page, for when a proxy changes the Host header. Comma-separated, e.g. https://designcoach.fontys.nl
const ALLOWED_ORIGINS = String(process.env.ALLOWED_ORIGINS || "").split(",").map((s) => {
  s = s.trim().replace(/\/+$/, "");
  if (s && /^[a-z][a-z0-9+.-]*:\/\//i.test(s)) { try { return new URL(s).origin.toLowerCase(); } catch (e) { /* keep as typed */ } }
  return s.toLowerCase();
}).filter(Boolean);
const MAX_BODY = Math.max(1, num(process.env.MAX_BODY_MB, 12)) * 1024 * 1024;
const limiter = relay.createLimiter({
  perUser: num(process.env.RATE_LIMIT_PER_USER, 30),
  windowMs: Math.max(1, num(process.env.RATE_LIMIT_WINDOW_MINUTES, 10)) * 60000,
  perDay: num(process.env.RATE_LIMIT_PER_DAY, 1000),
});

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
};
const SECURITY = {
  "Content-Security-Policy": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; worker-src 'self' blob:; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

let totalCost = 0;
let totalCalls = 0;

function sendJson(res, status, obj, extra) {
  const body = JSON.stringify(obj);
  res.writeHead(status, Object.assign({}, SECURITY, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Content-Length": Buffer.byteLength(body) }, extra || {}));
  res.end(body);
}
function sendError(res, status, type, message, extra) {
  sendJson(res, status, { type: "error", error: { type, message } }, extra);
}
function notFound(res) {
  res.writeHead(404, Object.assign({}, SECURITY, { "Content-Type": "text/plain; charset=utf-8" }));
  res.end("Niet gevonden");
}

function clientIp(req) { return String(req.socket.remoteAddress || "onbekend").replace(/^::ffff:/, ""); }
function userOf(req) {
  if (USER_HEADER) {
    const v = req.headers[USER_HEADER];
    if (v && String(v).trim()) return { id: String(v).trim().slice(0, 200), signedIn: true };
    return { id: "ip:" + clientIp(req), signedIn: false };
  }
  return { id: clientIp(req) === "127.0.0.1" || clientIp(req) === "::1" ? "local" : "ip:" + clientIp(req), signedIn: true };
}

// The page and /api/coach must come from the same site. Behind a proxy that rewrites the Host header,
// X-Forwarded-Host or ALLOWED_ORIGINS tells the server its public address.
function firstValue(v) { return String(v || "").split(",")[0].trim().toLowerCase(); }
function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  let o;
  try { o = new URL(origin); } catch (e) { return false; }
  const host = o.host.toLowerCase();
  if (host === firstValue(req.headers.host) || host === firstValue(req.headers["x-forwarded-host"])) return true;
  return ALLOWED_ORIGINS.some((a) => a === o.origin.toLowerCase() || a === host);
}
const forLog = (v) => String(v || "").replace(/[^\x21-\x7e]/g, "").replace(/"/g, "'").slice(0, 200);

function stamp() { return new Date().toISOString().replace("T", " ").replace(/\.\d+Z$/, "Z"); }
function logLine(user, log) {
  if (log.status === 200) totalCalls++;
  totalCost += log.cost || 0;
  const parts = ["[" + stamp() + "]", "coach", "status=" + log.status, "user=" + user, "ms=" + log.ms];
  if (log.inTok !== null) parts.push("in=" + log.inTok, "out=" + log.outTok);
  if (log.finish) parts.push("finish=" + log.finish);
  if (log.images) parts.push("images=" + log.images);
  if (log.type !== "ok") parts.push("type=" + log.type);
  if (log.cost) parts.push("cost~$" + log.cost.toFixed(4));
  parts.push("total~$" + totalCost.toFixed(2));
  if (log.detail) parts.push("detail=\"" + log.detail.replace(/"/g, "'") + "\"");
  (log.status >= 400 ? console.error : console.log)(parts.join(" "));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0, tooBig = false;
    req.on("data", (c) => {
      if (tooBig) return;
      size += c.length;
      if (size > MAX_BODY) { tooBig = true; chunks.length = 0; return; }
      chunks.push(c);
    });
    req.on("end", () => (tooBig ? reject(Object.assign(new Error("too large"), { code: "too_large" })) : resolve(Buffer.concat(chunks).toString("utf8"))));
    req.on("error", reject);
  });
}

async function handleCoach(req, res) {
  const user = userOf(req);
  if (req.method !== "POST") return sendError(res, 405, "method_not_allowed", "Gebruik POST.", { Allow: "POST" });
  if (REQUIRE_USER && !user.signedIn) return sendError(res, 401, "not_signed_in", "Je bent niet (meer) ingelogd.");
  if (!sameOrigin(req)) {
    const fh = req.headers["x-forwarded-host"];
    console.error("[" + stamp() + "] coach status=403 user=" + user.id + " type=forbidden_origin origin=\"" + forLog(req.headers.origin) + "\" host=\"" + forLog(req.headers.host) + "\""
      + (fh ? " forwarded_host=\"" + forLog(fh) + "\"" : "") + " (tip: is origin het eigen adres van de Designcoach? Zet het dan in ALLOWED_ORIGINS)");
    return sendError(res, 403, "forbidden", "Verzoek van een andere website geweigerd.");
  }
  if (!/application\/json/i.test(String(req.headers["content-type"] || ""))) return sendError(res, 415, "invalid_request", "Stuur JSON (Content-Type: application/json).");
  let raw;
  try { raw = await readBody(req); } catch (e) {
    if (e.code === "too_large") return sendError(res, 413, "too_large", "Het verzoek is te groot (maximaal " + Math.round(MAX_BODY / 1048576) + " MB).");
    return sendError(res, 400, "invalid_request", "Het verzoek kon niet worden gelezen.");
  }
  let body;
  try { body = JSON.parse(raw); } catch (e) { return sendError(res, 400, "invalid_request", "Het verzoek is geen geldige JSON."); }
  const lim = limiter.check(user.id);
  if (!lim.ok) {
    logLine(user.id, { status: 429, type: lim.type, ms: 0, inTok: null, outTok: null, cost: 0, detail: "" });
    return sendError(res, 429, lim.type, lim.type === "daily_limit" ? "De daglimiet van de Designcoach is bereikt." : "Te veel vragen in korte tijd.", { "Retry-After": String(lim.retryAfter) });
  }
  const out = await relay.handleCoach(body, cfg);
  logLine(user.id, out.log);
  sendJson(res, out.status, out.body);
}

function handleHealth(req, res) {
  const missing = relay.missingSettings(cfg);
  sendJson(res, 200, {
    ok: true, version: VERSION, configured: missing.length === 0, missing,
    model: cfg.model || null, reasoning: relay.reasoningLabel(cfg), limits: limiter.summary(),
  });
}

function serveStatic(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") { res.writeHead(405, Object.assign({}, SECURITY, { Allow: "GET, HEAD" })); return res.end(); }
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch (e) { return notFound(res); }
  if (rel.includes("\0")) return notFound(res);
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.normalize(path.join(PUBLIC, rel));
  if (!file.startsWith(PUBLIC + path.sep)) return notFound(res);
  if (path.relative(PUBLIC, file).split(path.sep).some((seg) => seg.startsWith("."))) return notFound(res);
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) return notFound(res);
    res.writeHead(200, Object.assign({}, SECURITY, {
      "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Content-Length": st.size,
      "Cache-Control": "no-cache",
    }));
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

const server = http.createServer((req, res) => {
  const p = (req.url || "/").split("?")[0];
  if (p === "/api/coach") {
    handleCoach(req, res).catch((e) => {
      console.error("[" + stamp() + "] onverwachte fout: " + relay.sanitize(e && e.message, cfg));
      if (!res.headersSent) sendError(res, 500, "error", "Er ging iets mis op de server.");
    });
    return;
  }
  if (p === "/api/health") return handleHealth(req, res);
  if (p.startsWith("/api/")) return sendError(res, 404, "not_found", "Onbekend adres.");
  serveStatic(req, res);
});
server.requestTimeout = cfg.timeoutMs + 30000;

function openBrowser(url) {
  const cmd = process.platform === "win32" ? ["cmd", ["/c", "start", "", url]] : process.platform === "darwin" ? ["open", [url]] : ["xdg-open", [url]];
  try { spawn(cmd[0], cmd[1], { stdio: "ignore", detached: true }).on("error", () => {}).unref(); } catch (e) { /* open it by hand */ }
}

server.on("error", (e) => {
  if (e.code === "EADDRINUSE") console.error("Poort " + PORT + " is al in gebruik. Draait de Designcoach al? Sluit dat venster, of zet PORT=3001 in .env.");
  else console.error("De server kon niet starten: " + e.message);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  const shown = HOST === "0.0.0.0" || HOST === "::" ? "localhost" : HOST === "127.0.0.1" ? "localhost" : HOST;
  const url = "http://" + shown + ":" + PORT + "/";
  const missing = relay.missingSettings(cfg);
  const lim = limiter.summary();
  console.log("");
  console.log("TGO Designcoach " + VERSION + " draait op " + url);
  console.log("  .env         : " + (envInfo.found ? "gevonden" : "niet gevonden (instellingen uit de omgeving)"));
  console.log("  AI-gateway   : " + (cfg.endpoint || "-"));
  console.log("  Model        : " + (cfg.model || "-"));
  console.log("  Redeneren    : " + relay.reasoningLabel(cfg));
  console.log("  Sleutel      : " + (cfg.apiKey ? "ingevuld, via header " + (cfg.authHeader === "bearer" ? "authorization" : cfg.authHeader) : "ONTBREEKT"));
  console.log("  Limiet       : " + lim.perUser + " vragen per " + lim.windowMinutes + " minuten per persoon, " + lim.perDay + " per dag in totaal");
  if (USER_HEADER) console.log("  Gebruiker    : uit header " + USER_HEADER + (REQUIRE_USER ? " (verplicht)" : ""));
  if (ALLOWED_ORIGINS.length) console.log("  Eigen adres  : " + ALLOWED_ORIGINS.join(", "));
  const loopback = HOST === "127.0.0.1" || HOST === "::1" || HOST.toLowerCase() === "localhost";
  const warnings = [];
  if (missing.length) warnings.push(missing.join(", ") + " ontbreekt in .env. De pagina werkt, maar de coach pas als dit is ingevuld.");
  if (REQUIRE_USER && !USER_HEADER) warnings.push("REQUIRE_USER=true werkt alleen samen met USER_HEADER. Nu wordt niemand geweigerd.");
  if (!USER_HEADER && !loopback) warnings.push("USER_HEADER is leeg. Achter een proxy tellen alle gebruikers dan samen als één persoon voor de limiet.");
  for (const w of warnings) { console.log(""); console.log("LET OP: " + w); }
  console.log("");
  console.log("Laat dit venster open zolang je de Designcoach gebruikt. Stoppen: Ctrl+C of dit venster sluiten.");
  console.log("Per antwoord verschijnt hieronder een regel met tokens en geschatte kosten (nooit de inhoud).");
  console.log("");
  if (process.argv.includes("--open")) openBrowser(url);
});

function shutdown() {
  console.log("\nGestopt. Vragen beantwoord: " + totalCalls + ", geschatte kosten: $" + totalCost.toFixed(2) + ".");
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 1500).unref();
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
