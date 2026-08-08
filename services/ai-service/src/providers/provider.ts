export interface AIProvider {

    generate(request: {
        model: string;
        prompt: string;
        options?: {
            temperature?: number;
            num_predict?: number;
            top_p?: number;
            top_k?: number;
        };
        think?: boolean;
        format?: unknown;
    }): Promise<string>;
    
}
