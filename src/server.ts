import "dotenv/config";
import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => ((m as { default?: ServerEntry }).default ?? (m as unknown as ServerEntry)),
    );
  }
  return serverEntryPromise;
}

function brandedErrorResponse(): Response {
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isCatastrophicSsrErrorBody(body: string, responseStatus: number): boolean {
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return false;
  }

  if (!payload || Array.isArray(payload) || typeof payload !== "object") {
    return false;
  }

  const fields = payload as Record<string, unknown>;
  const expectedKeys = new Set(["message", "status", "unhandled"]);
  if (!Object.keys(fields).every((key) => expectedKeys.has(key))) {
    return false;
  }

  return (
    fields.unhandled === true &&
    fields.message === "HTTPError" &&
    (fields.status === undefined || fields.status === responseStatus)
  );
}

function getEnvString(env: unknown, name: string): string | undefined {
  if (typeof process !== "undefined" && typeof process.env === "object") {
    const value = process.env[name];
    if (typeof value === "string" && value.length > 0) return value;
  }

  if (env && typeof env === "object") {
    const value = (env as Record<string, unknown>)[name];
    if (typeof value === "string" && value.length > 0) return value;
  }

  return undefined;
}

async function handleGeminiApiRequest(request: Request, env: unknown): Promise<Response> {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Groq API key not configured." }), {
      status: 405,
      headers: { "content-type": "application/json" },
    });
  }

  const apiKey = getEnvString(env, "GROQ_API_KEY");
  if (!apiKey) {
    return new Response(JSON.stringify({ error: "Gemini API key not configured." }), {
      status: 500,
      headers: { "content-type": "application/json" },
    });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON body." }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const prompt = typeof payload === "object" && payload && "prompt" in payload && typeof (payload as any).prompt === "string"
    ? (payload as any).prompt.trim()
    : "";

  if (!prompt) {
    return new Response(JSON.stringify({ error: "Missing prompt." }), {
      status: 400,
      headers: { "content-type": "application/json" },
    });
  }

  const url = "https://api.groq.com/openai/v1/chat/completions";

const response = await fetch(url, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  },
  body: JSON.stringify({
    model: "llama-3.1-8b-instant",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.7,
    max_tokens: 512,
  }),
});

  const textResponse = await response.text();
  if (!response.ok) {
    return new Response(JSON.stringify({ error: `Gemini API error: ${textResponse}` }), {
      status: response.status,
      headers: { "content-type": "application/json" },
    });
  }

  let json: any;
  try {
    json = JSON.parse(textResponse);
  } catch {
    return new Response(JSON.stringify({ error: "Invalid Gemini response format." }), {
      status: 500,
      headers: { "content-type": "application/json" },
    });
  }

  const text =
    json?.choices?.[0]?.message?.content ??
"Groq javob bera olmadi.";

  return new Response(JSON.stringify({ text }), {
    status: 200,
    headers: { "content-type": "application/json" },
  });
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isCatastrophicSsrErrorBody(body, response.status)) {
    return response;
  }

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return brandedErrorResponse();
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const url = new URL(request.url);
    if (url.pathname === "/api/gemini") {
      return await handleGeminiApiRequest(request, env);
    }

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return brandedErrorResponse();
    }
  },
};
