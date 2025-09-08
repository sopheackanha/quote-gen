export interface Quote {
    id: number;
    text: string;
    author: string;
}

export type QuoteState = Quote | { error: string };