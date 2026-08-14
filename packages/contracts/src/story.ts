import { z } from "zod";

export interface StoryGenerationInput {
  idea: string;
}

export const ChapterSchema =
    z.object({
        title: z.string(),

        text: z.string()
    });


export const StorySchema =
    z.object({

        title: z.string(),

        summary: z.string(),

        chapters:
            z.array(
                ChapterSchema
            )

    });


export type Chapter =
    z.infer<typeof ChapterSchema>;


export type Story =
    z.infer<typeof StorySchema>;

export const CreateStoryRequestSchema = z.object({
  idea: z.string().min(1)
});

export type CreateStoryRequest =
  z.infer<typeof CreateStoryRequestSchema>;

export const CreateSequelRequestSchema = z.object({
  idea: z.string().min(1)
});

export type CreateSequelRequest =
  z.infer<typeof CreateSequelRequestSchema>;

export interface StoryCharactersInput {
  story: Story;
}

export const StoryCharacterSchema = z.object({
  voice: z.string().min(1)
});

export const StoryCharactersSchema = z.record(
  z.string(),
  StoryCharacterSchema
);

export type StoryCharacter =
  z.infer<typeof StoryCharacterSchema>;

export type StoryCharacters =
  z.infer<typeof StoryCharactersSchema>;
