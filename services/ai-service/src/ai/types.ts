export interface GenerateRequest {

    task: string;

    input: unknown;

    options?: {
        model?: string;
        temperature?: number;
    };
}


export interface GenerateResponse {

    result: string;

    metadata: {
        model: string;
        durationMs: number;
        attempts: number;
    };
}