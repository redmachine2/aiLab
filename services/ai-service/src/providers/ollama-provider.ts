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
            top_p?: number;
            top_k?: number;
        };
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
                        options: request.options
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
            };


        return body.response;
    }
}