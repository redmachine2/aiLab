export class AIService {
    provider;
    constructor(provider) {
        this.provider = provider;
    }
    async generate(request) {
        const start = Date.now();
        const model = request.options?.model ??
            "qwen3:30b";
        const prompt = this.createPrompt(request);
        const result = await this.provider.generate({
            model,
            prompt,
            temperature: request.options
                ?.temperature
        });
        return {
            result,
            metadata: {
                model,
                durationMs: Date.now() - start
            }
        };
    }
    createPrompt(request) {
        return `
You are an AI assistant.

Task:
${request.task}

Input:
${JSON.stringify(request.input, null, 2)}

Return the best possible response.
`;
    }
}
//# sourceMappingURL=ai-service.js.map