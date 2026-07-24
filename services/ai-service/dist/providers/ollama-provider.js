export class OllamaProvider {
    url;
    constructor(url = "http://localhost:11434") {
        this.url = url;
    }
    async generate(request) {
        const response = await fetch(`${this.url}/api/generate`, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify({
                model: request.model,
                prompt: request.prompt,
                stream: false,
                options: {
                    temperature: request.temperature ?? .7
                }
            })
        });
        if (!response.ok) {
            throw new Error(`Ollama error ${response.status}`);
        }
        const body = await response.json();
        return body.response;
    }
}
//# sourceMappingURL=ollama-provider.js.map