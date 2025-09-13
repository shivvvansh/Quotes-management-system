import { Quote } from '../models/Quote';
import { QuoteData } from '../types';
import db from '../config/database';

export class QuoteService {
    async createQuote(quoteData: QuoteData): Promise<Quote> {
        const newQuote = await db('quotes').insert(quoteData).returning('*');
        return newQuote[0];
    }

    async getAllQuotes(): Promise<Quote[]> {
        return await db('quotes').select('*');
    }

    async getQuoteById(id: number): Promise<Quote | null> {
        const quote = await db('quotes').where({ id }).first();
        return quote || null;
    }

    async updateQuote(id: number, quoteData: Partial<QuoteData>): Promise<Quote | null> {
        const updatedQuote = await db('quotes').where({ id }).update(quoteData).returning('*');
        return updatedQuote[0] || null;
    }

    async deleteQuote(id: number): Promise<boolean> {
        const result = await db('quotes').where({ id }).del();
        return result > 0;
    }
}