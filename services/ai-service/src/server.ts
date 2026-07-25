import Fastify from 'fastify';
import { registerGenerateRoute } from './routes/generate.js';

export async function startServer() {
  const app = Fastify({
      logger: true
  });

  app.get("/health", async () => {
    const response = await fetch("http://localhost:11434/api/tags");
    return {
      status: "ok",
      ollama: response.ok
    };
  });

  registerGenerateRoute(app);

  await app.listen({
      host: "0.0.0.0",
      port: Number(process.env.PORT ?? 3100)
  });

  const shutdown = async () => {
    await app.close();
    process.exit(0);
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}
