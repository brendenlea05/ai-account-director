"use client";
import React, { useEffect, useRef, useState } from "react";

type Message = { role: "user" | "assistant" | "system"; content: string };
const KEY = "ad_chat_v1";

export function Chat(){
  const [messages, setMessages] = useState<Message[]>(()=>{
    if (typeof window === "undefined") return [];
    try { const raw = localStorage.getItem(KEY); if (raw) return JSON.parse(raw); } catch {}
    return [{ role:"assistant", content:"Hi — I connect to your Ollama backend via a streaming proxy. Use the Account Director presets on the left." }];
  });
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement|null>(null);
  const abortRef = useRef<AbortController|null>(null);

  useEffect(()=>{
    endRef.current?.scrollIntoView({ behavior:"smooth" });
    if (typeof window !== "undefined") localStorage.setItem(KEY, JSON.stringify(messages));
  }, [messages, loading]);

  useEffect(()=>{
    function onInsert(e:any){ setInput(prev => (prev ? prev + "\n\n" + e.detail : e.detail)); }
    function onClear(){ setMessages([{ role:"assistant", content:"Cleared. What do you want to do next?" }]); }
    window.addEventListener("insert-prompt", onInsert);
    window.addEventListener("clear-chat", onClear);
    return ()=>{ window.removeEventListener("insert-prompt", onInsert); window.removeEventListener("clear-chat", onClear); };
  }, []);

  async function onSend(e?:React.FormEvent){
    e?.preventDefault();
    if (!input.trim() || loading) return;
    const userMsg: Message = { role:"user", content: input.trim() };
    setMessages(m=>[...m, userMsg]);
    setInput("");
    setLoading(true);
    abortRef.current?.abort();
    const ac = new AbortController(); abortRef.current = ac;

    try {
      const res = await fetch("/api/chat", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ messages:[...messages, userMsg] }),
        signal: ac.signal
      });
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistant: Message = { role:"assistant", content:"" };
      setMessages(m=>[...m, assistant]);
      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream:true });
        acc += chunk;
        setMessages(m=>{ const copy=[...m]; copy[copy.length-1]={ role:"assistant", content: acc }; return copy; });
      }
    } catch (err:any) {
      setMessages(m=>[...m, { role:"assistant", content: "Error fetching response. " + (err?.message||"") }]);
    } finally { setLoading(false); }
  }
  function onStop(){ abortRef.current?.abort(); setLoading(false); }

  return (
    <div>
      <div className="space-y-3 max-h-[60vh] overflow-auto">
        {messages.map((m,i)=>(
          <div key={i} className={`flex ${m.role==="user"?"justify-end":""}`}>
            <div className={`max-w-[85%] card px-4 py-3 ${m.role==="user"?"border-white/20":""}`}>
              <div className="whitespace-pre-wrap">{m.content}</div>
            </div>
          </div>
        ))}
        <div ref={endRef}/>
      </div>

      <form onSubmit={onSend} className="mt-4 flex gap-2">
        <textarea
          className="input min-h-[64px]"
          value={input}
          onChange={e=>setInput(e.target.value)}
          placeholder="Type, or click a preset on the left…"
        />
        <div className="flex flex-col gap-2 w-[140px]">
          <button className="btn" disabled={loading} type="submit">{loading?"…":"Send"}</button>
          <button className="btn" disabled={!loading} type="button" onClick={onStop}>Stop</button>
        </div>
      </form>
    </div>
  );
}
