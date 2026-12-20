import { geminiAnswer } from "../rag/gemini.js";
import { localAnswer } from "../rag/local.js";

const MAX_LENGTH = 500;
const MAX_HISTORY = 7;
const PER_MINUTE = 12;

const json = (body, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// A light brake on abuse. Each server instance keeps its own count.
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60000);
  recent.push(now);
  if (hits.size > 2000) hits.clear();
  hits.set(ip, recent);
  return recent.length > PER_MINUTE;
}

function readMessages(body) {
  if (!Array.isArray(body?.messages)) return null;
  const messages = body.messages.slice(-MAX_HISTORY).map((m) => ({
    role: m?.role === "user" ? "user" : "assistant",
    text: typeof m?.text === "string" ? m.text.trim().slice(0, m.role === "user" ? MAX_LENGTH : 2000) : "",
  }));
  while (messages[0]?.role === "assistant") messages.shift();
  const valid = messages.length && messages.at(-1).role === "user" && messages.every((m) => m.text);
  return valid ? messages : null;
}

/* POST /api/chat  { messages: [{ role, text }] }  ->  { answer } */
export async function POST(request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  if (tooMany(ip)) return json({ error: "Too many questions at once. Please wait a minute." }, 429);

  const messages = readMessages(await request.json().catch(() => null));
  if (!messages) return json({ error: "Please type a question." }, 400);

  if (process.env.GEMINI_API_KEY) {
    try {
      return json({ answer: await geminiAnswer(messages) });
    } catch (err) {
      console.error(err);
    }
  }
  return json({ answer: localAnswer(messages.at(-1).text) });
}
