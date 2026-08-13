import Fastify from "fastify";
import { TtsService } from "./services/tts-service.js";
import { registerGenerateRoutes } from "./routes/generate.js";

export function createServer() {
  const app = Fastify({
    logger: true
  });

  const ttsService = new TtsService();

  app.get("/health", async () => {
    return {
      status: "ok"
    };
  });

  registerGenerateRoutes(
    app,
    ttsService
  );

  return app;
}
