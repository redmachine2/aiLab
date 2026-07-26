import type { FastifyInstance } from "fastify";
import {CreateSequelRequestSchema, CreateStoryRequestSchema} from "@ailab/contracts";
import { StoryGenerator } from "../services/story-generator.js";
import {StoryRepository} from "../repository/story-repository.js";
import { JobRepository} from "../repository/job-repository.js";

export async function registerStoryRoutes(
  app: FastifyInstance,
  storyGenerator: StoryGenerator,
  storyRepository: StoryRepository,
  jobRepository: JobRepository,
) {
  app.post("/stories", async (request) => {
    const body = CreateStoryRequestSchema.parse(request.body);
    return storyGenerator.start(body.idea);
  });

  app.get("/stories/:id", async (request, reply) => {
    const { id } =
      request.params as {
        id: string;
      };

    const job =
      storyRepository.get(id);

    if (!job) {
      return reply.status(404).send({
        message: "Story not found"
      });
    }

    return job;
  });

  app.get("/jobs/:id", async (request, reply) => {
    const { id } = request.params as {
      id: string;
    };

    const job = jobRepository.get(id);

    if (!job) {
      return reply.status(404).send({
        message: "Job not found"
      });
    }

    return job;
  });

  app.post(
    "/stories/:id/sequel",
    async (request) => {
      const { id } =
        request.params as {
          id: string;
        };

      const body =
        CreateSequelRequestSchema.parse(
          request.body
        );

      return storyGenerator.createSequel(
        id,
        body.idea
      );
    }
  );
}
