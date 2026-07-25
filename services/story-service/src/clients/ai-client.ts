import type {
  GenerateRequest,
  GenerateResponse
} from "@ailab/contracts";

export class AIClient {
  constructor(private readonly baseUrl: string) {}

  async generate<TResult, TInput = unknown>(
    request: GenerateRequest<TInput>
  ): Promise<TResult> {
    console.log(`${this.baseUrl}/generate`);
    console.log(request);
    const response = await fetch(`${this.baseUrl}/generate`, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify(request)
    });

    if (!response.ok) {
      const text = await response.text();
      console.log("AI error:", response.status, text);
      throw new Error(`AI service returned ${response.status}: ${text}`);
    }

    const body = await response.json() as GenerateResponse<TResult>;
    return body.result;
  }
}
