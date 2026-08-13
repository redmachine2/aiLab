import type { FastifyInstance } from "fastify";
import {
  TtsService,
  type GenerateAudioRequest
} from "../services/tts-service.js";

export async function registerGenerateRoutes(
  app: FastifyInstance,
  ttsService: TtsService
) {
  app.post("/generate", async (request) => {
    const body =
      request.body as GenerateAudioRequest;

    if (!body.text || typeof body.text !== "string") {
      return {
        error: "text is required"
      };
    }

    return ttsService.generate(body);
  });
}
