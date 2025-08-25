"use client";
import React from "react";

const PACK = [
  { title: "Weekly Account Plan", prompt: "You're an elite account director. Build a weekly plan with: Priorities, Risks & Mitigations, Stakeholder Touchpoints (names), Value Moments, Next Steps (owners & ISO dates)." },
  { title: "QBR Builder", prompt: "Create a 6‑slide QBR outline: Wins, ROI metrics, Usage/Adoption, Open Issues, Roadmap Asks, Renewal Plan. Bullet points, exec‑ready." },
  { title: "Client Emails (3)", prompt: "Write three client‑ready emails: 1) Follow‑up, 2) Renewal nudge, 3) Friendly check‑in. Include subject + concise body + clear CTA." },
  { title: "Churn Recovery (7‑day)", prompt: "Signals: usage down, champion left, open P1. Build a 7‑day recovery plan with comms, quick wins, exec alignment, KPIs." },
  { title: "Executive Summary", prompt: "Create a one‑page executive summary: Context, KPIs, Value Delivered, Risks, Next Steps. Crisp bullets." }
];

export function Sidebar({ onInsert, onClear, onRefresh }:{ onInsert:(t:string)=>void; onClear:()=>void; onRefresh:()=>void; }){
  return (
    <div className="space-y-5">
      <div>
        <div className="label mb-2">Quick</div>
        <div className="grid grid-cols-2 gap-2">
          <button className="btn" onClick={()=>onInsert("Summarize the following into an action plan with owners, dates, and risks.")}>Summarize → Plan</button>
          <button className="btn" onClick={()=>onInsert("Draft a client‑ready email with subject, bullets, and a clear CTA.")}>Emailify</button>
        </div>
      </div>

      <div>
        <div className="label mb-2">Account Director</div>
        <div className="space-y-2">
          {PACK.map((p)=>(
            <button key={p.title} className="btn w-full" onClick={()=>onInsert(p.prompt)}>{p.title}</button>
          ))}
        </div>
      </div>

      <div>
        <div className="label mb-2">Utilities</div>
        <div className="grid grid-cols-2 gap-2">
          <a className="btn" href="/api/health" target="_blank">Health</a>
          <button className="btn" onClick={onClear}>Clear Chat</button>
          <button className="btn" onClick={onRefresh}>Reset Tools</button>
          <a className="btn" href="/api/export/pptx" target="_blank">Export Sample PPTX</a>
        </div>
      </div>
    </div>
  );
}
