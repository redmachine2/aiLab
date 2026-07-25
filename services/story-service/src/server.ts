import Fastify from "fastify";
import { AIClient } from "./clients/ai-client.js";
import { StoryRepository } from "./repository/story-repository.js";
import { registerStoryRoutes } from "./routes/stories.js";
import { StoryService } from "./services/story-service.js";

export async function createServer() {
  const app = Fastify({
    logger: true
  });

  const aiClient = new AIClient("http://localhost:3100");
  const repository = new StoryRepository();
  const storyService = new StoryService(aiClient, repository);

  app.get("/health", async () => {
    return {
      status: "ok"
    };
  });

  await registerStoryRoutes(app, storyService);

  return app;
}
