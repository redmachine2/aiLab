export interface StoryRequest {
    prompt: string;
    age?: number;
}

export interface StoryResponse {
    id: string;
    title: string;
    chapters: Chapter[];
}

export interface Chapter {
    title: string;
    content: string;
}