"use client";
import React, { useEffect, useRef, useState } from "react";
import { Sidebar } from "../../components/Sidebar";
import { Chat } from "../../components/Chat";
import { Tools } from "../../components/Tools";

export default function AppPage(){
  const [refresh, setRefresh] = useState(0);
  return (
    <main className="min-h-screen">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white"></div>
          <span className="uppercase tracking-[0.2em] text-sm">Account Director AI</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="/api/health" className="btn">Health</a>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto grid lg:grid-cols-[320px_1fr] gap-6 px-6 pb-10">
        <aside className="card p-4">
          <Sidebar onInsert={(t)=>window.dispatchEvent(new CustomEvent("insert-prompt", { detail: t }))} onClear={()=>window.dispatchEvent(new Event("clear-chat"))} onRefresh={()=>setRefresh(v=>v+1)} />
        </aside>
        <main className="grid gap-6">
          <div className="card p-4">
            <Chat />
          </div>
          <div className="card p-4">
            <Tools key={refresh} />
          </div>
        </main>
      </section>
    </main>
  );
}
