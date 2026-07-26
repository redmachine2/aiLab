export type StoryJobType =
  | "STORY_GENERATION"
  | "SEQUEL_GENERATION"
  | "AUDIO_GENERATION";

export type StoryJobStatus =
  | "PENDING"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED"

export interface Job {
  id: string;
  storyId: string;
  type: StoryJobType;
  status: StoryJobStatus;
  input?: unknown;
  error?: string;
  createdAt: Date;
  updatedAt: Date;
}
