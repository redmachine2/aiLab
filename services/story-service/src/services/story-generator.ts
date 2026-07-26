import { randomUUID } from "node:crypto";
import type { Story } from "@ailab/contracts";
import { AIClient } from "../clients/ai-client.js";
import { StoryRepository } from "../repository/story-repository.js";
import { JobRepository } from "../repository/job-repository.js";
import {Job} from "../models/job.js";
import {StoredStory} from "../models/story.js";

export class StoryGenerator {
  constructor(
    private readonly aiClient: AIClient,
    private readonly storyRepository: StoryRepository,
    private readonly jobRepository: JobRepository
  ) {}

  async start(idea: string) {
    const now = new Date();
    const storyId = randomUUID();

    this.storyRepository.save({
      id: storyId,
      idea,
      createdAt: now,
      updatedAt: now
    });
    const jobtoSave: Job = {
      id: randomUUID(),
      storyId,
      type: "STORY_GENERATION",
      status: "PENDING",
      input: {
        idea
      },
      createdAt: now,
      updatedAt: now
    };
    const job = this.jobRepository.save(jobtoSave);

    this.process(job.id, storyId);

    return {
      storyId,
      jobId: job.id,
      status: job.status
    };
  }

  private async process(jobId: string, storyId: string) {
    try {
      this.jobRepository.update(jobId, {
        status: "RUNNING"
      });

      const story =
        await this.aiClient.generate<
          Story,
          { idea: string }
        >({
          task: "story-generation",
          input: {
            idea: this.getIdea(jobId)
          }
        });

      this.storyRepository.updateContent(
        storyId,
        story
      );

      this.jobRepository.update(jobId, {
        status: "COMPLETED"
      });
    } catch (error) {
      this.jobRepository.update(jobId, {
        status: "FAILED",
        error:
          error instanceof Error
            ? error.message
            : String(error)
      });
    }
  }

  private getIdea(jobId: string): string {
    const job =
      this.jobRepository.get(jobId);

    if (!job?.input) {
      throw new Error(
        `Unable to find input for job ${jobId}`
      );
    }

    const input =
      job.input as { idea: string };

    return input.idea;
  }

  async createSequel(
    previousStoryId: string,
    idea: string
  ) {
    const previousStory =
      this.storyRepository.get(previousStoryId);

    if (!previousStory) {
      throw new Error("Story not found");
    }

    if (!previousStory.content) {
      throw new Error("Story has no generated content");
    }

    const now = new Date();
    const storyId = randomUUID();

    this.storyRepository.save({
      id: storyId,
      idea,
      createdAt: now,
      updatedAt: now
    });

    const job = this.jobRepository.save({
      id: randomUUID(),
      storyId,
      type: "SEQUEL_GENERATION",
      status: "PENDING",
      input: {
        previousStoryId,
        idea
      },
      createdAt: now,
      updatedAt: now
    });

    this.processSequel(
      job.id,
      storyId,
      previousStory,
      idea
    );

    return {
      storyId,
      jobId: job.id,
      status: job.status
    };
  }

  private async processSequel(
    jobId: string,
    storyId: string,
    previousStory: StoredStory,
    idea: string
  ) {
    try {
      this.jobRepository.update(jobId, {
        status: "RUNNING"
      });

      const story =
        await this.aiClient.generate<Story, { previousStory?: Story, idea: string }>({
          task: "story-sequel-generation",
          input: {
            previousStory: previousStory.content,
            idea
          }
        });

      this.storyRepository.updateContent(
        storyId,
        story
      );

      this.jobRepository.update(jobId, {
        status: "COMPLETED"
      });
    } catch (error) {
      this.jobRepository.update(jobId, {
        status: "FAILED",
        error:
          error instanceof Error
            ? error.message
            : String(error)
      });
    }
  }
}
