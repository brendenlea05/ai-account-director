export const runtime = "nodejs";

function envOr(name: string, fallback: string | undefined = undefined){
  const v = process.env[name];
  if (!v && fallback === undefined) throw new Error(`Missing env: ${name}`);
  return v ?? fallback;
}

export async function GET(){
  try {
    const OLLAMA_URL = envOr("OLLAMA_URL");
    const version = await fetch(`${OLLAMA_URL}/api/version`).then(r=>r.json());
    const tags = await fetch(`${OLLAMA_URL}/api/tags`).then(r=>r.json());
    return new Response(JSON.stringify({ ok:true, version, tags }, null, 2), { headers:{ "Content-Type":"application/json" } });
  } catch (e:any) {
    return new Response(JSON.stringify({ ok:false, error:e?.message||String(e) }, null, 2), { status:500, headers:{ "Content-Type":"application/json" } });
  }
}
