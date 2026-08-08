export const AITasks = {
  StoryGeneration: "story-generation"
} as const;

export type AITask = typeof AITasks[keyof typeof AITasks];

export interface GenerateRequest<
  TInput extends Record<string, unknown> = Record<string, unknown>,
  TOptions = GenerateOptions
> {
  task: string;
  input: TInput;
  options?: TOptions;
}

export interface GenerateOptions {
  model?: string;
  temperature?: number;
  format?: unknown;
}

export interface GenerateResponse<TResult = unknown> {
  result: TResult;
  metadata: GenerateMetadata;
}

export interface GenerateMetadata {
  model: string;
  durationMs: number;
  attempts: number;
}
