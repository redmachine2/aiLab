import {
  StorySchema, StoryToTtsResultSchema, UnoSchema, StoryCharactersSchema
} from "@ailab/contracts";


export const schemas = {
    story: StorySchema,
    uno: UnoSchema,
    "story-to-tts": StoryToTtsResultSchema,
    "story-characters": StoryCharactersSchema,
};
