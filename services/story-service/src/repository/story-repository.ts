import { randomUUID } from "node:crypto";
import type { Story } from "@ailab/contracts";

export interface StoredStory extends Story {
  id: string;
}

export class StoryRepository {
  private readonly stories = new Map<string, StoredStory>();

  save(story: Story): StoredStory {
    const stored = {
      id: randomUUID(),
      ...story
    };

    this.stories.set(stored.id, stored);
    return stored;
  }

  get(id: string): StoredStory | undefined {
    return this.stories.get(id);
  }
}
