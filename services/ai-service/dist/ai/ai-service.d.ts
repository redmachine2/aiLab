import type { GenerateRequest, GenerateResponse } from "./types.js";
import type { AIProvider } from "../providers/provider.js";
export declare class AIService {
    private provider;
    constructor(provider: AIProvider);
    generate(request: GenerateRequest): Promise<GenerateResponse>;
    private createPrompt;
}
