export const generateRandomQuote = (quotes: string[]): string => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
};

export const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
};

export const validateQuoteInput = (input: string): boolean => {
    return input.trim().length > 0;
};