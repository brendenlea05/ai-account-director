# Account Director AI (Hosted, No Tokens)

Modern, sleek Next.js app that automates Account Director / CSM workflows.
- **Hosted-ready** (GitHub → Vercel import)
- **No tokens**: proxies to your own **Ollama** backend
- Deterministic exports **without AI**: Tasks CSV, .eml emails, .ics invites, QBR .pptx

## 0) Backend (one-time)
Provision a small GPU VM and run:
```bash
curl -fsSL https://ollama.com/install.sh | sh
ollama pull llama3.1
# Expose externally:
OLLAMA_HOST=0.0.0.0 ollama serve
```
Put Nginx/Caddy with TLS in front if possible (https://llama.yourdomain.com).

## 1) Configure environment on Vercel
Project Settings → Environment Variables:
- `OLLAMA_URL` = https://llama.yourdomain.com
- `OLLAMA_MODEL` = llama3.1
- (optional) `MOCK_MODE` = 1

## 2) Local dev (optional)
```bash
npm install
cp .env.example .env.local
npm run dev
```

## 3) Use
- Landing at `/`
- App at `/app`
- Health at `/api/health`

## Notes
- `/api/chat` proxies and streams from your Ollama backend.
- Exports (CSV/EML/ICS/PPTX) work even if AI is down.
