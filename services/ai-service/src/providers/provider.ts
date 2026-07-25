export interface AIProvider {

    generate(request: {
        model: string;
        prompt: string;
        options?: {
            temperature?: number;
            top_p?: number;
            top_k?: number;
        };
    }): Promise<string>;
    
}