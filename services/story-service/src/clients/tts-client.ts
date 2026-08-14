import type { TtsSegment } from "@ailab/contracts";

export interface StoryToTtsRequest {
  story: string;
  characters: Record<string, { voice: string }>;
}

export interface StoryToTtsResult {
  segments: TtsSegment[];
}

export class TtsClient {
  constructor(private readonly baseUrl: string) {}

  async generateSegments(
    request: StoryToTtsRequest
  ): Promise<StoryToTtsResult> {
    const response = await fetch(`${this.baseUrl}/generate-segments`, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(request)
    });

    if (!response.ok) {
      const text = await response.text();
      console.log("TTS error:", response.status, text);
      throw new Error(`TTS service returned ${response.status}: ${text}`);
    }

    return response.json() as Promise<StoryToTtsResult>;
  }

  async generateAudio(segment: TtsSegment): Promise<string> {
    const response = await fetch(`${this.baseUrl}/generate`, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(segment)
    });

    if (!response.ok) {
      const text = await response.text();
      console.log("TTS generate error:", response.status, text);
      throw new Error(`TTS generate returned ${response.status}: ${text}`);
    }

    const body = await response.json() as { filePath?: string };
    if (!body.filePath) {
      throw new Error("No filePath returned from TTS service");
    }
    return body.filePath;
  }
}
