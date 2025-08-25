"use client";
import React, { useState } from "react";

export function Tools(){
  const [name, setName] = useState("");
  const [contacts, setContacts] = useState("");
  const [standup, setStandup] = useState("09:30");
  const [renewal, setRenewal] = useState("");

  function dl(name: string, blob: Blob){
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name; a.click();
    URL.revokeObjectURL(url);
  }
  function csv(t: string){ return new Blob([t], { type:"text/csv;charset=utf-8" }); }
  function txt(t: string){ return new Blob([t], { type:"text/plain;charset=utf-8" }); }
  function ics(summary:string, description:string, startLocalISO:string, mins=30){
    const dtStart = startLocalISO.replace(/[-:]/g,"").split(".")[0];
    const dtEnd = new Date(new Date(startLocalISO).getTime()+mins*60000).toISOString().replace(/[-:]/g,"").split(".")[0];
    const ics = [
      "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Account Director AI//EN","BEGIN:VEVENT",
      "UID:"+Date.now()+"@account-director-ai",
      "DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z",
      "DTSTART:"+dtStart.replace("Z",""),
      "DTEND:"+dtEnd.replace("Z",""),
      "SUMMARY:"+summary,
      "DESCRIPTION:"+description.replace(/\n/g,"\n"),
      "END:VEVENT","END:VCALENDAR"
    ].join("\r\n");
    return new Blob([ics], { type:"text/calendar;charset=utf-8" });
  }
  function nextDayISO(hhmm:string){
    const [hh, mm] = (hhmm||"09:30").split(":").map(x=>parseInt(x,10));
    const d = new Date(); d.setDate(d.getDate()+1); d.setHours(hh||9, mm||30, 0, 0);
    return d.toISOString();
  }

  function genTasks(){
    const base = `Task,Owner,Due Date,Priority,Status
Client check-in,You,${new Date().toISOString().slice(0,10)},High,Open
QBR draft,You,${new Date(Date.now()+7*86400000).toISOString().slice(0,10)},Medium,Open
Risk review,You,${new Date(Date.now()+3*86400000).toISOString().slice(0,10)},High,Open`;
    dl(`${(name||"account").replace(/\W+/g,"_")}-tasks.csv`, csv(base));
  }
  function genEmails(){
    const to = contacts || "client@example.com";
    const emails = [
      { subject:`${name||"Account"} — Follow-up & next steps`, body:`Hi team,\n\nGreat speaking today. Here are the next steps:\n• ...\n• ...\n\nDoes Wednesday 2pm work for a quick checkpoint?\n\nThanks,\nYou` },
      { subject:`${name||"Account"} — Renewal planning`, body:`Hi team,\n\nWe’re approaching renewal and I’d like to align on outcomes and ROI. Proposed plan:\n• ...\n• ...\n\nOpen to your availability next week.\n\nBest,\nYou` },
      { subject:`Quick check-in — ${name||"Account"}`, body:`Hi,\n\nWanted to check on how things are going and if anything needs attention.\nHappy to jump on a call.\n\nThanks,\nYou` }
    ];
    emails.forEach((e, i)=>{
      const eml = [
        "From: you@example.com",
        "To: "+to,
        "Subject: "+e.subject,
        "Content-Type: text/plain; charset=utf-8",
        "",
        e.body
      ].join("\r\n");
      dl(`${(name||"account").replace(/\W+/g,"_")}-email${i+1}.eml`, new Blob([eml], { type:"message/rfc822" }));
    });
  }
  async function genPPTX(){
    const { default: PptxGenJS } = await import("pptxgenjs");
    const pptx = new (PptxGenJS as any)();
    const s1 = pptx.addSlide(); s1.addText("QBR — "+(name||"Account"), { x:0.5, y:0.5, fontSize:26, bold:true });
    const s2 = pptx.addSlide(); s2.addText("Wins\n• ...\n\nROI\n• ...\n\nRisks\n• ...", { x:0.5, y:0.8, fontSize:18, w:9, h:4.5 });
    const blob = await pptx.write("blob");
    dl(`${(name||"account").replace(/\W+/g,"_")}-QBR.pptx`, blob);
  }
  function genICS(){
    const iso = nextDayISO(standup);
    dl(`${(name||"account").replace(/\W+/g,"_")}-standup.ics`, ics("Weekly Account Standup", "Weekly touchpoint", iso, 30));
  }

  return (
    <div className="space-y-4">
      <div className="grid md:grid-cols-4 gap-3">
        <div><div className="label mb-2">Account</div><input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Acme Corp"/></div>
        <div><div className="label mb-2">Contacts (comma)</div><input className="input" value={contacts} onChange={e=>setContacts(e.target.value)} placeholder="alex@acme.com, dana@acme.com"/></div>
        <div><div className="label mb-2">Standup (HH:MM)</div><input className="input" value={standup} onChange={e=>setStandup(e.target.value)} placeholder="09:30"/></div>
        <div><div className="label mb-2">Renewal</div><input className="input" value={renewal} onChange={e=>setRenewal(e.target.value)} placeholder="2025-12-31"/></div>
      </div>
      <div className="label">Deterministic tools (no AI needed)</div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <button className="btn" onClick={genTasks}>Tasks CSV</button>
        <button className="btn" onClick={genEmails}>3 Emails (.eml)</button>
        <button className="btn" onClick={genICS}>Standup (.ics)</button>
        <button className="btn" onClick={genPPTX}>QBR Deck (.pptx)</button>
      </div>
    </div>
  );
}
