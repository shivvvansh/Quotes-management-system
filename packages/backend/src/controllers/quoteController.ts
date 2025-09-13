import { Request, Response } from 'express';
import { ApiError } from '../middleware/errorHandler';
import Quote from '../models/Quote';
import { z } from 'zod';

// Input validation schemas
const quoteSchema = z.object({
  text: z.string().min(1).max(1000),
  author: z.string().min(1).max(100),
  source: z.string().max(255).optional(),
  tags: z.array(z.string().min(1).max(50)).optional(),
});

const updateQuoteSchema = quoteSchema.partial();

export default {
  /**
   * Get all quotes with optional filtering
   */
  async getQuotes(req: Request, res: Response) {
    try {
      const { search, author, tags, favorites } = req.query;
      
      // Build filter object
      const filter: any = {};
      
      if (search && typeof search === 'string') {
        filter.search = search;
      }
      
      if (author && typeof author === 'string') {
        filter.author = author;
      }
      
      if (tags) {
        // Handle tags as comma-separated string
        if (typeof tags === 'string') {
          filter.tags = tags.split(',').map(tag => tag.trim());
        }
      }
      
      if (favorites === 'true' && req.user) {
        filter.favorites = true;
      }
      
      // Get quotes with filters
      const quotes = await Quote.findAll(filter, req.user?.id);
      
      res.status(200).json(quotes);
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Get a quote by ID
   */
  async getQuoteById(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        throw ApiError.badRequest('Invalid quote ID');
      }
      
      const quote = await Quote.findById(id, req.user?.id);
      
      if (!quote) {
        throw ApiError.notFound('Quote not found');
      }
      
      res.status(200).json(quote);
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Create a new quote
   */
  async createQuote(req: Request, res: Response) {
    try {
      if (!req.user) {
        throw ApiError.unauthorized();
      }
      
      // Validate input
      const validatedData = quoteSchema.parse(req.body);
      
      // Create quote
      const newQuote = await Quote.create({
        ...validatedData,
        created_by: req.user.id,
      });
      
      res.status(201).json(newQuote);
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw ApiError.badRequest('Invalid input data', error.errors);
      }
      throw error;
    }
  },
  
  /**
   * Update a quote
   */
  async updateQuote(req: Request, res: Response) {
    try {
      if (!req.user) {
        throw ApiError.unauthorized();
      }
      
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        throw ApiError.badRequest('Invalid quote ID');
      }
      
      // Validate input
      const validatedData = updateQuoteSchema.parse(req.body);
      
      // Check if quote exists
      const existingQuote = await Quote.findById(id);
      if (!existingQuote) {
        throw ApiError.notFound('Quote not found');
      }
      
      // Check if user is authorized to update this quote
      if (existingQuote.created_by !== req.user.id && req.user.role !== 'admin') {
        throw ApiError.forbidden('You are not authorized to update this quote');
      }
      
      // Update quote
      const updatedQuote = await Quote.update(id, {
        ...validatedData,
        created_by: req.user.id,
      });
      
      if (!updatedQuote) {
        throw ApiError.internal('Failed to update quote');
      }
      
      res.status(200).json(updatedQuote);
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw ApiError.badRequest('Invalid input data', error.errors);
      }
      throw error;
    }
  },
  
  /**
   * Delete a quote
   */
  async deleteQuote(req: Request, res: Response) {
    try {
      if (!req.user) {
        throw ApiError.unauthorized();
      }
      
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        throw ApiError.badRequest('Invalid quote ID');
      }
      
      // Check if quote exists
      const quote = await Quote.findById(id);
      if (!quote) {
        throw ApiError.notFound('Quote not found');
      }
      
      // Check if user is authorized to delete this quote
      if (quote.created_by !== req.user.id && req.user.role !== 'admin') {
        throw ApiError.forbidden('You are not authorized to delete this quote');
      }
      
      // Delete quote
      await Quote.delete(id);
      
      res.status(204).send();
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Toggle favorite status for a quote
   */
  async toggleFavorite(req: Request, res: Response) {
    try {
      if (!req.user) {
        throw ApiError.unauthorized();
      }
      
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        throw ApiError.badRequest('Invalid quote ID');
      }
      
      // Check if quote exists
      const quote = await Quote.findById(id);
      if (!quote) {
        throw ApiError.notFound('Quote not found');
      }
      
      // Toggle favorite status
      const isFavorite = await Quote.toggleFavorite(id, req.user.id);
      
      // Get updated quote
      const updatedQuote = await Quote.findById(id, req.user.id);
      
      res.status(200).json({
        ...updatedQuote,
        isFavorite
      });
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Get all tags
   */
  async getTags(req: Request, res: Response) {
    try {
      const tags = await Quote.getAllTags();
      res.status(200).json(tags);
    } catch (error) {
      throw error;
    }
  }
};