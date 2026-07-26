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
