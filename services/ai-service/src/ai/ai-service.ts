import { PromptService } from "../prompts/PromptService.js";
import { TaskRegistry } from "./TaskRegistry.js";
import type {
    GenerateRequest,
    GenerateResponse
} from "./types.js";

import type {
    AIProvider
} from "../providers/provider.js";


export class AIService {

    private readonly promptService = new PromptService();
    private readonly taskRegistry = new TaskRegistry();


    constructor(
        private provider:AIProvider,
    ){}

    public async initialize(): Promise<void> {
        await this.taskRegistry.initialize();
    }

    async generate(
        request:GenerateRequest
    ):Promise<GenerateResponse>{

        const start =
            Date.now();

        const task = this.taskRegistry.get(request.task);

        const prompt =
            await this.promptService.render(
                task.prompt,
                {
                    input: JSON.stringify(request.input),
                    ...request.options
                }
            );

        const result =
            await this.provider.generate({
                model: request.options?.model ?? task.defaultModel,
                prompt,
                temperature: request.options?.temperature ?? task.temperature
            });

        return {
            result,
            metadata:{
                model: request.options?.model ?? task.defaultModel,
                durationMs:
                    Date.now() - start
            }
        };
    }
}