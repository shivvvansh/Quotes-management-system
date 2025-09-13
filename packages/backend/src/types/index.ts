export interface Quote {
    id: number;
    text: string;
    author: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface User {
    id: number;
    username: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateQuoteInput {
    text: string;
    author: string;
}

export interface UpdateQuoteInput {
    id: number;
    text?: string;
    author?: string;
}