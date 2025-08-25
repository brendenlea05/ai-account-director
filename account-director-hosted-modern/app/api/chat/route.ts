import { NextRequest } from "next/server";

export const runtime = "nodejs";

function envOr(name: string, fallback: string | undefined = undefined){
  const v = process.env[name];
  if (!v && fallback === undefined) throw new Error(`Missing env: ${name}`);
  return v ?? fallback;
}

export async function POST(req: NextRequest){
  try {
    const MOCK = process.env.MOCK_MODE === "1";
    const { messages } = await req.json();
    if (MOCK) {
      const echo = messages[messages.length-1]?.content || "Hello from mock.";
      return new Response(`MOCK: ${echo}`, { headers: { "Content-Type":"text/plain; charset=utf-8" } });
    }

    const OLLAMA_URL = envOr("OLLAMA_URL");
    const OLLAMA_MODEL = envOr("OLLAMA_MODEL", "llama3.1");

    const upstream = await fetch(`${OLLAMA_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type":"application/json" },
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        stream: true,
        messages: [
          { role: "system", content: "You are a precise, helpful Account Director copilot. Be structured and concise."},
          ...messages
        ]
      })
    });
    if (!upstream.ok || !upstream.body) {
      const err = await upstream.text();
      return new Response("Upstream error (Ollama): " + err, { status: 502 });
    }

    const stream = new ReadableStream({
      async start(controller){
        const reader = upstream.body!.getReader();
        const decoder = new TextDecoder();
        const encoder = new TextEncoder();
        let buffer = "";
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream:true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";
          for (const line of lines) {
            const t = line.trim(); if (!t) continue;
            try {
              const json = JSON.parse(t);
              const delta = json?.message?.content || "";
              if (delta) controller.enqueue(encoder.encode(delta));
            } catch { /* ignore partial lines */ }
          }
        }
        controller.close();
      }
    });

    return new Response(stream, { headers: { "Content-Type":"text/plain; charset=utf-8" } });
  } catch (e: any) {
    return new Response("Bad request: " + (e?.message||"unknown"), { status: 400 });
  }
}
