import Link from "next/link";

export default function Landing(){
  return (
    <main className="min-h-screen">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-white"></div>
          <span className="uppercase tracking-[0.2em] text-sm">Account Director AI</span>
        </div>
        <div className="flex items-center gap-4">
          <a href="/api/health" className="btn">Health</a>
          <Link href="/app" className="btn primary">Open App</Link>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 py-10 md:py-24 items-end">
        <div className="flex flex-col gap-6">
          <h1 className="h1">Automate your accounts.<br/>Deliver like a pro.</h1>
          <p className="p">
            A sleek Account Director workspace that runs on your own model server.
            No tokens. No keys. Fast streaming via a proxy to your Ollama backend.
            Deterministic exports so you never miss a beat.
          </p>
          <div className="flex gap-4">
            <Link href="/app" className="btn">Open App</Link>
            <a href="/api/health" className="btn">Health Check</a>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="card p-4">
              <div className="text-sm text-muted">Exports</div>
              <div className="text-xl mt-1">PPTX / CSV / EML / ICS</div>
            </div>
            <div className="card p-4">
              <div className="text-sm text-muted">Proxy</div>
              <div className="text-xl mt-1">Instant Streaming</div>
            </div>
          </div>
        </div>
        <div className="card p-6 md:p-10">
          <div className="text-sm text-muted mb-3">Screens</div>
          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 border border-line rounded-xl">Weekly Plan</div>
            <div className="p-3 border border-line rounded-xl">QBR Builder</div>
            <div className="p-3 border border-line rounded-xl">Client Emails</div>
            <div className="p-3 border border-line rounded-xl">Churn Recovery</div>
          </div>
        </div>
      </section>
    </main>
  );
}
