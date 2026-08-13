import type { AIProvider } from "./provider.js";


export class OllamaProvider implements AIProvider {


    constructor(
        private readonly url =
            "http://localhost:11434"
    ){}


    async generate(request: {
        model:string;
        prompt:string;
        options?: {
            temperature?: number;
            num_predict?: number;
            num_ctx?: number;
            top_p?: number;
            top_k?: number;
        };
        think?: boolean;
        format?: unknown;
    }):Promise<string>{

        const response =
            await fetch(
                `${this.url}/api/generate`,
                {
                    method: "POST",
                    headers: {
                        "content-type": "application/json"
                    },
                    body: JSON.stringify({
                        model: request.model,
                        prompt: request.prompt,
                        stream:false,
                        options: request.options,
                        think: request.think,
                        format: request.format
                    })
                }
            );

        if(!response.ok){
            throw new Error(
                `Ollama error ${response.status}`
            );
        }

        const body =
            await response.json() as {
                response:string
              done_reason?: string;
            };

        if (body.done_reason === 'length') {
          throw new Error(`AI Generation exceeded the configured output token limit`);
        }
        console.log(body);
        return body.response;
    }
}
