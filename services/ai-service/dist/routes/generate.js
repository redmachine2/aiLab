import { AIService } from "../ai/ai-service.js";
import { OllamaProvider } from "../providers/ollama-provider.js";
const aiService = new AIService(new OllamaProvider());
export function registerGenerateRoute(app) {
    app.post("/generate", async (request) => {
        return await aiService.generate(request.body);
    });
}
//# sourceMappingURL=generate.js.map