import { buildApp } from "./app";

const host = "127.0.0.1";
const port = 8000;

async function startServer() {
  const server = await buildApp();
  await server.listen({ host, port });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
