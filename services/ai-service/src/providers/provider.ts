export interface AIProvider {

    generate(request: {
        model: string;
        prompt: string;
        temperature?: number;
    }): Promise<string>;
    
}