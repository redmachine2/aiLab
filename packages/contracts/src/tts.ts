import { z } from "zod";

export interface TtsSegment {
  voice: string;
  text: string;
  speed?: number;
  pauseAfterMs?: number;
}

export interface StoryToTtsInput {
  story: string;
  characters?: Record<string, {
    voice: string;
  }>;
}

export interface StoryToTtsResult {
  segments: TtsSegment[];
}

export const TtsSegmentSchema = z.object({
  voice: z.string().min(1),
  text: z.string().min(1),
  speed: z.number().min(0.8).max(1.2).optional(),
  pauseAfterMs: z.number().int().min(0).optional()
});

export const StoryToTtsResultSchema = z.object({
  segments: z.array(TtsSegmentSchema).min(1)
});
