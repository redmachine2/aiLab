export interface TaskDefinition {
    id: string;
    prompt: string;
    defaultModel: string;
    temperature: number;
    topP?: number;
    topK?: number;
    schema?: string;
    retries?: number;
    retryType?: string;
}