import Fastify from "fastify";
import { AIClient } from "./clients/ai-client.js";
import { TtsClient } from "./clients/tts-client.js";
import { registerStoryRoutes } from "./routes/stories.js";
import {StoryGenerator} from "./services/story-generator.js";
import {JobRepository} from "./repository/job-repository.js";
import {StoryRepository} from "./repository/story-repository.js";

export async function createServer() {
  const app = Fastify({
    logger: true
  });

  const aiClient = new AIClient("http://localhost:3100");
  const ttsClient = new TtsClient("http://localhost:3102");
  const jobRepository = new JobRepository();
  const storyRepository = new StoryRepository();
  const storyGenerator = new StoryGenerator(aiClient, ttsClient, storyRepository, jobRepository);

  app.get("/health", async () => {
    return {
      status: "ok"
    };
  });

  await registerStoryRoutes(app, storyGenerator, storyRepository, jobRepository);

  return app;
}
