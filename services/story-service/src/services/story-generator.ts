import { randomUUID } from "node:crypto";
import type { Story, StoryCharacters } from "@ailab/contracts";
import { AIClient } from "../clients/ai-client.js";
import { TtsClient } from "../clients/tts-client.js";
import { StoryRepository } from "../repository/story-repository.js";
import { JobRepository } from "../repository/job-repository.js";
import {Job} from "../models/job.js";
import {StoredStory} from "../models/story.js";

export class StoryGenerator {
  constructor(
    private readonly aiClient: AIClient,
    private readonly ttsClient: TtsClient,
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

      console.log("Generating Story");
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
      console.log("Story Generated");

      this.storyRepository.updateContent(
        storyId,
        story
      );
      console.log("Generating characters");
      // Generate character mappings
      const characters =
        await this.aiClient.generate<
          StoryCharacters,
          { story: Story }
        >({
          task: "story-characters",
          input: {
            story
          }
        });

      console.log("Generating characters complete");
      this.storyRepository.updateCharacters(
        storyId,
        characters
      );

      console.log("Generating tts");
      // Generate TTS for each chapter
      await this.generateTtsForChapters(
        storyId,
        story,
        characters
      );
      console.log("Generating tts complete")
      console.log("Job COMPLETED")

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

  private async generateTtsForChapters(
    storyId: string,
    story: Story,
    characters: StoryCharacters
  ) {
    for (let i = 0; i < story.chapters.length; i++) {
      const chapter = story.chapters[i];
      try {
        const segments =
          await this.aiClient.generate<
            { segments: Array<{ voice: string; text: string; speed?: number; pauseAfterMs?: number }> },
            { story: string; characters: Record<string, { voice: string }> }
          >({
            task: "story-to-tts",
            input: {
              story: chapter.text,
              characters
            }
          });

        // Generate audio for each segment
        for (const segment of segments.segments) {
          await this.ttsClient.generateAudio(segment);
        }

        console.log(
          `TTS generation completed for chapter ${i + 1} of story ${storyId}`
        );
      } catch (error) {
        console.error(
          `Failed to generate TTS for chapter ${i + 1}:`,
          error instanceof Error ? error.message : String(error)
        );
        throw error;
      }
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
      characters: previousStory.characters,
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

      // Use previous story's characters if available, otherwise generate new ones
      const characters = previousStory.characters
        ? previousStory.characters
        : await this.aiClient.generate<
          StoryCharacters,
          { story: Story }
        >({
          task: "story-characters",
          input: {
            story
          }
        });

      if (!previousStory.characters) {
        this.storyRepository.updateCharacters(
          storyId,
          characters
        );
      }

      // Generate TTS for each chapter
      await this.generateTtsForChapters(
        storyId,
        story,
        characters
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
