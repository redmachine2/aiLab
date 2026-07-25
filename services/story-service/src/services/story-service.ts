import { AIClient } from "../clients/ai-client.js";
import { StoryRepository } from "../repository/story-repository.js";
import { AITasks, Story, StoryGenerationInput } from "@ailab/contracts";

export class StoryService {
  constructor(
    private readonly aiClient: AIClient,
    private readonly repository: StoryRepository
  ) {}

  async create(idea: string) {
    const story = await this.aiClient.generate<Story, StoryGenerationInput>({
      task: AITasks.StoryGeneration,
      input: {
        idea
      }
    });

    return this.repository.save(story);
  }

  get(id: string) {
    return this.repository.get(id);
  }
}
