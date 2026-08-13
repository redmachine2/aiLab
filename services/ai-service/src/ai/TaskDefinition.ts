export interface TaskDefinition {
    id: string;
    prompt: string;
    defaultModel: string;
    temperature: number;
    num_predict?: number;
    maxTokens?: number;
    topP?: number;
    topK?: number;
    schema?: string;
    retries?: number;
    retryType?: string;
    think?: boolean
}
