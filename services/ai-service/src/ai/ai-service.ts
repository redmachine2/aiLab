import { PromptService } from "../prompts/PromptService.js";
import { TaskRegistry } from "./TaskRegistry.js";
import { TaskDefinition } from "./TaskDefinition.js";

import type {
    AIProvider
} from "../providers/provider.js";
import { validateSchema } from "../validation/schema-validator.js";
import {GenerateOptions, GenerateRequest, GenerateResponse} from "@ailab/contracts";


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
    request: GenerateRequest
): Promise<GenerateResponse> {

    const startTime = Date.now();

    const task =
        this.taskRegistry.get(
            request.task
        );


    const maxRetries =
        task.retries ?? 0;


    let lastError: Error | undefined;


    for (
        let attempt = 0;
        attempt <= maxRetries;
        attempt++
    ) {

        try {
            const result =
                await this.generateAttempt(
                    task,
                    request.input,
                    request.options,
                    lastError?.message
                );

            return {
                result,
                metadata:{
                    model: task.defaultModel,
                    durationMs: Date.now() - startTime, // Placeholder for actual duration measurement
                    attempts: attempt + 1
                }
            };

        } catch(error) {
            lastError =
                error instanceof Error
                    ? error
                    : new Error(
                        String(error)
                    );

            console.log(
                `AI generation attempt ${attempt + 1} failed:`,
                lastError.message
            );
        }
    }

    throw new Error(
        `AI generation failed after ${
            maxRetries + 1
        } attempts: ${
            lastError?.message
        }`
    );
}

    private async generateAttempt(
        task: TaskDefinition,
        input: Record<string, unknown>,
        options?: GenerateOptions,
        previousError?: string
    ) {
        let retryTask = task;
        if (task.retryType) {
            retryTask = this.taskRegistry.get(task.retryType);
        }
        let prompt =
        await this.promptService.render(
            task.prompt,
            input
        );

    if (previousError) {
        prompt += `

Your previous response failed validation.

Error:
${previousError}

Return ONLY valid JSON.
Do not include markdown.
`;
    }
    const raw =
        await this.provider.generate({
            model: previousError ? retryTask.defaultModel : task.defaultModel,
            prompt,
            options: {
                temperature: previousError ? retryTask.temperature : task.temperature,
                num_predict: previousError ? retryTask.num_predict : task.num_predict,
                num_ctx: previousError ? retryTask.maxTokens : task.maxTokens,
                top_p: previousError ? retryTask.topP : task.topP,
                top_k: previousError ? retryTask.topK : task.topK
            },
            format: options?.format,
            think: previousError ? retryTask.think : task.think
        });

    let parsed;

    try {
        parsed = this.parseJsonResponse(raw);
    } catch {
        throw new Error(
            "Response was not valid JSON"
        );
    }

    if (task.schema) {
        return validateSchema(
            task.schema,
            parsed
        );

    }
    return parsed;
    }

    private parseJsonResponse(response: string): unknown {
      let text = response.trim();

      if (text.startsWith("```")) {
        text = text.replace(/^```(?:json)?\s*/i, "");
        text = text.replace(/\s*```$/, "");
      }

      return JSON.parse(text);
    }
}
