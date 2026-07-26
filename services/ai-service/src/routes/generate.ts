import type {
    FastifyInstance
} from "fastify";

import {
    AIService
} from "../ai/ai-service.js";

import {
    OllamaProvider
} from "../providers/ollama-provider.js";


const aiService =
    new AIService(
        new OllamaProvider()
    );
await aiService.initialize();

export function registerGenerateRoute(
    app:FastifyInstance
){
    app.post(
        "/generate",
        async(request:any)=>{
          console.log(request.body);
            return await aiService.generate(
                request.body as any
            );
        }
    );

}
