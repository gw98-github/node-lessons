# fastapi-empty (Node + TypeScript)

Parallel shell to Python `fastapi-empty`. **FastAPI** is Python; here you use **Fastify** in TypeScript — same ideas (HTTP API, plugins, validation later), different stack.

```bash
cd "workspace/fastapi-empty"
npm install
bash run.sh
```

- App: http://127.0.0.1:8000  

Layout (same idea as a production Fastify app):

- `src/index.ts` — bootstrap, `listen`
- `src/app.ts` — `buildApp()`, register plugins/routes
- `src/routes/` — route plugins (add handlers here)

Python FastAPI docs live in the **Python learning** repo (`workspace/02-mid/fastapi-empty`).