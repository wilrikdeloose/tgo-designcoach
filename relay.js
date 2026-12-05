"use strict";
/*
 * TGO Designcoach – AI relay behind POST /api/coach
 *
 * The page sends a question in the shape of Anthropic's Messages API:
 *   { system, messages, max_tokens }            (a "model" sent by the page is ignored)
 * The relay checks it, adds key, model and settings from the environment (.env),
 * forwards it to the Fontys AI gateway (Portkey, OpenAI-compatible "chat completions")
 * and returns the answer in the shape the page expects:
 *   { type: "message", content: [{ type: "text", text }], usage: { input_tokens, output_tokens } }
 * Errors come back as { type: "error", error: { type, message } } with an HTTP status.
 *
 * It stores nothing and never logs questions, answers or the key. The same module can be
 * used by server.js (laptop or a Fontys server) or wrapped in a serverless function.
 */

const LIMITS = { systemChars: 200000, messages: 60, textChars: 200000, images: 5 };
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

class RelayError extends Error {
  constructor(status, type, message, detail) {
    super(message);
    this.status = status;
    this.type = type;
    this.detail = detail || "";
  }
}

function num(v, d) {
  if (v === undefined || v === null || String(v).trim() === "") return d;
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
}

function parseHeaders(v) {
  if (!v || !String(v).trim()) return {};
  let o = null;
  try { o = JSON.parse(v); } catch (e) { o = null; }
  if (!o || typeof o !== "object" || Array.isArray(o)) {
    throw new Error('AI_EXTRA_HEADERS is geen geldige JSON. Voorbeeld: {"x-portkey-config":"pc-..."}');
  }
  const out = {};
  Object.keys(o).forEach((k) => {
    if (typeof o[k] === "string" || typeof o[k] === "number") out[k.toLowerCase()] = String(o[k]);
  });
  return out;
}

/* All settings come from environment variables (or .env); see .env.example. */
function settings(env) {
  const effort = String(env.AI_REASONING_EFFORT === undefined ? "high" : env.AI_REASONING_EFFORT).trim().toLowerCase();
  return {
    apiKey: String(env.AI_API_KEY || "").trim(),
    model: String(env.AI_MODEL || "").trim(),
    endpoint: String(env.AI_ENDPOINT || "").trim(),
    authHeader: String(env.AI_AUTH_HEADER || "x-portkey-api-key").trim().toLowerCase(),
    extraHeaders: parseHeaders(env.AI_EXTRA_HEADERS),
    reasoningEffort: ["", "off", "none", "uit", "false", "0"].includes(effort) ? "" : effort,
    thinkingBudget: Math.max(0, Math.round(num(env.AI_THINKING_BUDGET, 0))),
    reasoningExtraTokens: Math.max(0, Math.round(num(env.AI_REASONING_EXTRA_TOKENS, 8000))),
    maxTokens: Math.max(256, Math.round(num(env.AI_MAX_TOKENS, 4000))),
    timeoutMs: Math.max(10, num(env.AI_TIMEOUT_SECONDS, 120)) * 1000,
    priceIn: Math.max(0, num(env.AI_PRICE_INPUT_PER_MTOK, 2)),
    priceOut: Math.max(0, num(env.AI_PRICE_OUTPUT_PER_MTOK, 10)),
  };
}

function missingSettings(cfg) {
  return [["AI_API_KEY", cfg.apiKey], ["AI_MODEL", cfg.model], ["AI_ENDPOINT", cfg.endpoint]]
    .filter((x) => !x[1]).map((x) => x[0]);
}

function reasoningLabel(cfg) {
  if (cfg.thinkingBudget > 0) return "extended thinking, budget " + cfg.thinkingBudget + " tokens" + (cfg.reasoningEffort ? " + reasoning_effort " + cfg.reasoningEffort : "");
  if (cfg.reasoningEffort) return "reasoning_effort " + cfg.reasoningEffort;
  return "uit (standaard van het model)";
}

function sanitize(text, cfg) {
  let s = String(text || "");
  if (cfg && cfg.apiKey && cfg.apiKey.length >= 6) s = s.split(cfg.apiKey).join("***");
  return s.replace(/\s+/g, " ").trim().slice(0, 300);
}

/* ---------- request: Messages API shape -> chat completions ---------- */
function convertContent(content, role) {
  if (typeof content === "string") return { value: content, images: 0, chars: content.length };
  if (!Array.isArray(content)) throw new RelayError(400, "invalid_request", "Elk bericht heeft tekst of een lijst met onderdelen nodig.");
  const parts = [];
  let images = 0, chars = 0, onlyText = true;
  content.forEach((b) => {
    if (!b || typeof b !== "object") return;
    if (b.type === "text" && typeof b.text === "string") {
      parts.push({ type: "text", text: b.text });
      chars += b.text.length;
    } else if (b.type === "image" && b.source && b.source.type === "base64" && typeof b.source.data === "string" && role === "user") {
      const mt = String(b.source.media_type || "").toLowerCase();
      if (!IMAGE_TYPES.includes(mt)) throw new RelayError(400, "image_rejected", "Dit afbeeldingsformaat wordt niet ondersteund: " + (mt || "onbekend") + ".");
      parts.push({ type: "image_url", image_url: { url: "data:" + mt + ";base64," + b.source.data } });
      images++;
      onlyText = false;
    } else if (b.type === "document") {
      parts.push({ type: "text", text: "[Er was een PDF bijgevoegd die hier niet als bestand kan worden meegestuurd.]" });
    }
  });
  if (onlyText) {
    const text = parts.map((p) => p.text).join("\n\n");
    return { value: text, images: 0, chars: text.length };
  }
  return { value: parts, images, chars };
}

function buildRequest(body, cfg) {
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new RelayError(400, "invalid_request", "Het verzoek is geen geldig JSON-object.");
  const system = typeof body.system === "string" ? body.system : "";
  if (system.length > LIMITS.systemChars) throw new RelayError(413, "too_large", "De instructies zijn te lang.");
  const msgs = body.messages;
  if (!Array.isArray(msgs) || msgs.length < 1) throw new RelayError(400, "invalid_request", "Het verzoek bevat geen berichten.");
  if (msgs.length > LIMITS.messages) throw new RelayError(413, "too_large", "Het gesprek is te lang voor één verzoek.");
  let images = 0, chars = system.length;
  const out = [];
  msgs.forEach((m) => {
    if (!m || (m.role !== "user" && m.role !== "assistant")) throw new RelayError(400, "invalid_request", "Berichten moeten de rol user of assistant hebben.");
    const c = convertContent(m.content, m.role);
    images += c.images;
    chars += c.chars;
    if (typeof c.value === "string" && !c.value.trim()) return;
    out.push({ role: m.role, content: c.value });
  });
  if (!out.length) throw new RelayError(400, "invalid_request", "Het verzoek bevat geen tekst.");
  if (images > LIMITS.images) throw new RelayError(413, "too_large", "Er zijn te veel afbeeldingen bijgevoegd (maximaal " + LIMITS.images + ").");
  if (chars > LIMITS.systemChars + LIMITS.textChars) throw new RelayError(413, "too_large", "Het verzoek bevat te veel tekst.");

  const asked = Math.round(num(body.max_tokens, 1200));
  const answerTokens = Math.min(Math.max(asked, 64), cfg.maxTokens);
  let maxTokens = answerTokens;
  if (cfg.thinkingBudget > 0) maxTokens = answerTokens + Math.max(cfg.thinkingBudget, cfg.reasoningEffort ? cfg.reasoningExtraTokens : 0);
  else if (cfg.reasoningEffort) maxTokens = answerTokens + cfg.reasoningExtraTokens;

  const payload = { model: cfg.model, messages: [{ role: "system", content: system }, ...out], max_tokens: maxTokens };
  if (!system) payload.messages.shift();
  if (cfg.reasoningEffort) payload.reasoning_effort = cfg.reasoningEffort;
  if (cfg.thinkingBudget > 0) payload.thinking = { type: "enabled", budget_tokens: cfg.thinkingBudget };

  const headers = { "content-type": "application/json", accept: "application/json" };
  if (cfg.thinkingBudget > 0) headers["x-portkey-strict-open-ai-compliance"] = "false";
  Object.assign(headers, cfg.extraHeaders);
  if (cfg.authHeader === "authorization" || cfg.authHeader === "bearer") headers.authorization = "Bearer " + cfg.apiKey;
  else headers[cfg.authHeader] = cfg.apiKey;

  return { payload, headers, images };
}

/* ---------- response: chat completions -> Messages API shape ---------- */
function textOf(msg) {
  if (!msg) return "";
  if (typeof msg.content === "string") return msg.content;
  if (Array.isArray(msg.content)) {
    return msg.content.map((p) => (p && typeof p === "object" && (p.type === "text" || p.type === "output_text") ? p.text || "" : typeof p === "string" ? p : "")).join("");
  }
  if (Array.isArray(msg.content_blocks)) return msg.content_blocks.filter((b) => b && b.type === "text").map((b) => b.text || "").join("");
  return "";
}

function convertResponse(data) {
  const choice = data && Array.isArray(data.choices) ? data.choices[0] : null;
  const msg = choice && choice.message;
  let text = textOf(msg);
  if (!text && msg && Array.isArray(msg.content_blocks)) text = msg.content_blocks.filter((b) => b && b.type === "text").map((b) => b.text || "").join("");
  const fr = choice ? choice.finish_reason : null;
  const u = (data && data.usage) || {};
  return {
    id: (data && data.id) || null,
    type: "message",
    role: "assistant",
    model: (data && data.model) || null,
    content: [{ type: "text", text: text || "" }],
    stop_reason: fr === "length" ? "max_tokens" : fr === "stop" || fr === "end_turn" ? "end_turn" : fr || null,
    usage: {
      input_tokens: Number.isFinite(u.prompt_tokens) ? u.prompt_tokens : null,
      output_tokens: Number.isFinite(u.completion_tokens) ? u.completion_tokens : null,
    },
  };
}

function upstreamError(status, text, cfg) {
  let msg = "";
  try {
    const j = JSON.parse(text);
    msg = (j && j.error && (typeof j.error === "string" ? j.error : j.error.message || j.error.type)) || (j && j.message) || "";
  } catch (e) { msg = text; }
  const detail = sanitize(msg, cfg);
  const budget = /budget|quota|exhaust|credit|spend/i.test(detail);
  if (status === 401 || status === 403) return new RelayError(502, "gateway_auth", "De AI-gateway weigert de sleutel of de rechten (HTTP " + status + ").", detail);
  if (status === 402 || status === 412 || (budget && status >= 400 && status < 500)) return new RelayError(429, "budget", "Het AI-budget is (voorlopig) op.", detail);
  if (status === 429) return new RelayError(429, "gateway_rate_limit", "De AI-gateway ontvangt te veel verzoeken.", detail);
  if (status === 413) return new RelayError(413, "too_large", "Het verzoek is te groot voor de AI-gateway.", detail);
  if (status === 400 && /image|media type|base64/i.test(detail)) return new RelayError(400, "image_rejected", "De AI kon een bijgevoegde afbeelding niet gebruiken.", detail);
  if (status >= 400 && status < 500) return new RelayError(502, "gateway_request", "De AI-gateway weigert het verzoek (HTTP " + status + ").", detail);
  return new RelayError(502, "gateway_unavailable", "De AI-gateway is niet beschikbaar (HTTP " + status + ").", detail);
}

/* ---------- the relay ---------- */
async function forward(req, cfg, fetchImpl) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), cfg.timeoutMs);
  let res, text;
  try {
    res = await fetchImpl(cfg.endpoint, { method: "POST", headers: req.headers, body: JSON.stringify(req.payload), signal: ctl.signal });
    text = await res.text();
  } catch (e) {
    const timeout = e && (e.name === "AbortError" || e.name === "TimeoutError");
    const cause = e && e.cause && (e.cause.code || e.cause.message) ? " (" + (e.cause.code || e.cause.message) + ")" : "";
    throw new RelayError(timeout ? 504 : 502, timeout ? "gateway_timeout" : "gateway_unreachable",
      timeout ? "De AI-gateway antwoordde niet op tijd." : "De AI-gateway is niet bereikbaar.", sanitize((e && e.message ? e.message : String(e)) + cause, cfg));
  } finally {
    clearTimeout(timer);
  }
  if (!res.ok) throw upstreamError(res.status, text, cfg);
  let data;
  try { data = JSON.parse(text); } catch (e) { throw new RelayError(502, "gateway_unavailable", "De AI-gateway gaf geen geldig antwoord.", sanitize(text, cfg)); }
  if (data && data.error && !data.choices) throw upstreamError(502, text, cfg);
  return { data, status: res.status };
}

/*
 * Handles one coach request. Returns { status, body, log } – never throws.
 * log = { status, type, ms, inTok, outTok, finish, detail, images, cost } for one log line.
 */
async function handleCoach(body, cfg, opts) {
  const fetchImpl = (opts && opts.fetch) || globalThis.fetch;
  const t0 = Date.now();
  const log = { status: 0, type: "ok", ms: 0, inTok: null, outTok: null, finish: null, detail: "", images: 0, cost: 0 };
  const fail = (e) => {
    log.status = e.status || 500;
    log.type = e.type || "error";
    log.detail = e.detail || "";
    log.ms = Date.now() - t0;
    return { status: log.status, body: { type: "error", error: { type: log.type, message: e.message } }, log };
  };
  try {
    const missing = missingSettings(cfg);
    if (missing.length) throw new RelayError(500, "not_configured", "De AI-koppeling is niet ingesteld (" + missing.join(", ") + " ontbreekt).");
    const req = buildRequest(body, cfg);
    log.images = req.images;
    const { data } = await forward(req, cfg, fetchImpl);
    const out = convertResponse(data);
    log.status = 200;
    log.ms = Date.now() - t0;
    log.inTok = out.usage.input_tokens;
    log.outTok = out.usage.output_tokens;
    log.finish = out.stop_reason;
    log.cost = ((log.inTok || 0) * cfg.priceIn + (log.outTok || 0) * cfg.priceOut) / 1e6;
    if (!out.content[0].text.trim()) {
      log.type = "empty";
      log.detail = out.stop_reason === "max_tokens" ? "antwoord afgebroken: max_tokens bereikt (meer AI_REASONING_EXTRA_TOKENS?)" : "leeg antwoord";
    }
    return { status: 200, body: out, log };
  } catch (e) {
    if (e instanceof RelayError) return fail(e);
    return fail(new RelayError(500, "error", "Er ging iets mis in de relay.", sanitize(e && e.message, cfg)));
  }
}

/* Per-person limit within a time window, plus a daily cap for everyone together. In memory. */
function createLimiter(opts) {
  const perUser = Math.max(0, Math.round(num(opts && opts.perUser, 30)));
  const windowMs = Math.max(1000, num(opts && opts.windowMs, 600000));
  const perDay = Math.max(0, Math.round(num(opts && opts.perDay, 1000)));
  const hits = new Map();
  let day = new Date().toISOString().slice(0, 10);
  let dayCount = 0;
  return {
    check(user) {
      const now = Date.now();
      const today = new Date(now).toISOString().slice(0, 10);
      if (today !== day) { day = today; dayCount = 0; }
      if (perDay > 0 && dayCount >= perDay) return { ok: false, type: "daily_limit", retryAfter: 3600 };
      const list = (hits.get(user) || []).filter((t) => now - t < windowMs);
      if (perUser > 0 && list.length >= perUser) {
        hits.set(user, list);
        return { ok: false, type: "rate_limit", retryAfter: Math.max(1, Math.ceil((windowMs - (now - list[0])) / 1000)) };
      }
      list.push(now);
      hits.set(user, list);
      dayCount++;
      if (hits.size > 5000) hits.forEach((v, k) => { if (!v.length || now - v[v.length - 1] > windowMs) hits.delete(k); });
      return { ok: true };
    },
    summary() { return { perUser, windowMinutes: Math.round(windowMs / 60000), perDay }; },
  };
}

module.exports = { settings, missingSettings, reasoningLabel, buildRequest, convertResponse, handleCoach, createLimiter, RelayError, sanitize };
