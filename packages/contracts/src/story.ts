import { z } from "zod";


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