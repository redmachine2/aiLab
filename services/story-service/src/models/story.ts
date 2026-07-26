import type { Story } from "@ailab/contracts";

export interface StoredStory {
  id: string;
  idea: string;
  title?: string;
  summary?: string;
  content?: Story;
  createdAt: Date;
  updatedAt: Date;
}
