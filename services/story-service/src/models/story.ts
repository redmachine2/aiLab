import type { Story, StoryCharacters } from "@ailab/contracts";

export interface StoredStory {
  id: string;
  idea: string;
  title?: string;
  summary?: string;
  content?: Story;
  characters?: StoryCharacters;
  createdAt: Date;
  updatedAt: Date;
}
