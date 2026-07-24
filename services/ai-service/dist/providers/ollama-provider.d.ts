import type { AIProvider } from "./provider.js";
export declare class OllamaProvider implements AIProvider {
    private readonly url;
    constructor(url?: string);
    generate(request: {
        model: string;
        prompt: string;
        temperature?: number;
    }): Promise<string>;
}
