import type { FastifyInstance } from "fastify";
import { StoryService } from "../services/story-service.js";
import {CreateStoryRequestSchema} from "@ailab/contracts";

export async function registerStoryRoutes(
  app: FastifyInstance,
  storyService: StoryService
) {
  app.post("/stories", async (request) => {
    const body = CreateStoryRequestSchema.parse(request.body);
    return storyService.create(body.idea);
  });

  app.get("/stories/:id", async (request, reply) => {
    const { id } = request.params as { id: string };

    const story = storyService.get(id);

    if (!story) {
      return reply.status(404).send({
        message: "Story not found"
      });
    }

    return story;
  });
}
