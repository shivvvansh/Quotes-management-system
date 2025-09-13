import db from '../config/database';

export interface Quote {
  id: number;
  text: string;
  author: string;
  source?: string;
  created_by: number;
  created_at: Date;
  updated_at: Date;
  tags?: string[];
  isFavorite?: boolean;
}

export interface QuoteInput {
  text: string;
  author: string;
  source?: string;
  created_by: number;
  tags?: string[];
}

export interface QuoteFilter {
  search?: string;
  author?: string;
  tags?: string[];
  favorites?: boolean;
  userId?: number;
}

class QuoteModel {
  // Get all quotes with optional filters
  async findAll(filter?: QuoteFilter, userId?: number): Promise<Quote[]> {
    let query = `
      SELECT q.*, 
        CASE WHEN f.quote_id IS NOT NULL THEN true ELSE false END AS "isFavorite",
        ARRAY_AGG(t.name) FILTER (WHERE t.name IS NOT NULL) AS tags
      FROM quotes q
      LEFT JOIN quote_tags qt ON q.id = qt.quote_id
      LEFT JOIN tags t ON qt.tag_id = t.id
      LEFT JOIN favorites f ON q.id = f.quote_id AND f.user_id = $1
    `;
    
    const queryParams: any[] = [userId || 0];
    let paramCount = 2;
    let whereClause = [];
    
    // Add search filter
    if (filter?.search) {
      whereClause.push(`(
        q.text ILIKE $${paramCount} OR 
        q.author ILIKE $${paramCount} OR 
        q.source ILIKE $${paramCount} OR
        t.name ILIKE $${paramCount}
      )`);
      queryParams.push(`%${filter.search}%`);
      paramCount++;
    }
    
    // Add author filter
    if (filter?.author) {
      whereClause.push(`q.author ILIKE $${paramCount}`);
      queryParams.push(`%${filter.author}%`);
      paramCount++;
    }
    
    // Add tag filter
    if (filter?.tags && filter.tags.length > 0) {
      const tagPlaceholders = filter.tags.map((_, idx) => `$${paramCount + idx}`);
      whereClause.push(`t.name IN (${tagPlaceholders.join(', ')})`);
      queryParams.push(...filter.tags);
      paramCount += filter.tags.length;
    }
    
    // Add favorites filter
    if (filter?.favorites && userId) {
      whereClause.push(`f.user_id = $${paramCount}`);
      queryParams.push(userId);
      paramCount++;
    }
    
    // Add userId filter (only show quotes created by this user)
    if (filter?.userId) {
      whereClause.push(`q.created_by = $${paramCount}`);
      queryParams.push(filter.userId);
      paramCount++;
    }
    
    // Add WHERE clause if we have any filters
    if (whereClause.length > 0) {
      query += ` WHERE ${whereClause.join(' AND ')}`;
    }
    
    // Group by to handle the array_agg
    query += ` GROUP BY q.id, f.quote_id ORDER BY q.created_at DESC`;
    
    const result = await db.query(query, queryParams);
    return result.rows;
  }
  
  // Get quote by ID
  async findById(id: number, userId?: number): Promise<Quote | null> {
    const query = `
      SELECT q.*, 
        CASE WHEN f.quote_id IS NOT NULL THEN true ELSE false END AS "isFavorite",
        ARRAY_AGG(t.name) FILTER (WHERE t.name IS NOT NULL) AS tags
      FROM quotes q
      LEFT JOIN quote_tags qt ON q.id = qt.quote_id
      LEFT JOIN tags t ON qt.tag_id = t.id
      LEFT JOIN favorites f ON q.id = f.quote_id AND f.user_id = $1
      WHERE q.id = $2
      GROUP BY q.id, f.quote_id
    `;
    
    const result = await db.query(query, [userId || 0, id]);
    return result.rows[0] || null;
  }
  
  // Create a new quote
  async create(quoteData: QuoteInput): Promise<Quote> {
    // Start a transaction
    const client = await db.connect();
    
    try {
      await client.query('BEGIN');
      
      // Insert the quote
      const quoteResult = await client.query(
        `INSERT INTO quotes (text, author, source, created_by) 
         VALUES ($1, $2, $3, $4) 
         RETURNING *`,
        [quoteData.text, quoteData.author, quoteData.source || null, quoteData.created_by]
      );
      
      const quote = quoteResult.rows[0];
      
      // Handle tags if provided
      if (quoteData.tags && quoteData.tags.length > 0) {
        for (const tagName of quoteData.tags) {
          // Check if tag exists, create if not
          const tagResult = await client.query(
            `INSERT INTO tags (name) VALUES ($1) 
             ON CONFLICT (name) DO UPDATE SET name = $1 
             RETURNING id`,
            [tagName]
          );
          
          const tagId = tagResult.rows[0].id;
          
          // Create quote-tag association
          await client.query(
            `INSERT INTO quote_tags (quote_id, tag_id) VALUES ($1, $2)`,
            [quote.id, tagId]
          );
        }
      }
      
      // Commit the transaction
      await client.query('COMMIT');
      
      // Get the complete quote with tags
      return this.findById(quote.id, quoteData.created_by) as Promise<Quote>;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
  
  // Update a quote
  async update(id: number, quoteData: Partial<QuoteInput>): Promise<Quote | null> {
    // Start a transaction
    const client = await db.connect();
    
    try {
      await client.query('BEGIN');
      
      // Build the update query
      let query = 'UPDATE quotes SET ';
      const values: any[] = [];
      let paramCount = 1;
      
      // Add fields to update
      if (quoteData.text !== undefined) {
        query += `text = $${paramCount}, `;
        values.push(quoteData.text);
        paramCount++;
      }
      
      if (quoteData.author !== undefined) {
        query += `author = $${paramCount}, `;
        values.push(quoteData.author);
        paramCount++;
      }
      
      if (quoteData.source !== undefined) {
        query += `source = $${paramCount}, `;
        values.push(quoteData.source);
        paramCount++;
      }
      
      // Remove trailing comma and space if we have fields to update
      if (paramCount > 1) {
        query = query.slice(0, -2);
        query += ` WHERE id = $${paramCount} RETURNING *`;
        values.push(id);
        
        // Execute the update
        const result = await client.query(query, values);
        
        if (result.rows.length === 0) {
          await client.query('ROLLBACK');
          return null;
        }
      }
      
      // Handle tags if provided
      if (quoteData.tags) {
        // Delete existing quote-tag associations
        await client.query(
          `DELETE FROM quote_tags WHERE quote_id = $1`,
          [id]
        );
        
        // Add new tags
        for (const tagName of quoteData.tags) {
          // Check if tag exists, create if not
          const tagResult = await client.query(
            `INSERT INTO tags (name) VALUES ($1) 
             ON CONFLICT (name) DO UPDATE SET name = $1 
             RETURNING id`,
            [tagName]
          );
          
          const tagId = tagResult.rows[0].id;
          
          // Create quote-tag association
          await client.query(
            `INSERT INTO quote_tags (quote_id, tag_id) VALUES ($1, $2)`,
            [id, tagId]
          );
        }
      }
      
      // Commit the transaction
      await client.query('COMMIT');
      
      // Get the updated quote with tags
      return this.findById(id, quoteData.created_by);
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }
  
  // Delete a quote
  async delete(id: number): Promise<boolean> {
    const result = await db.query(
      'DELETE FROM quotes WHERE id = $1 RETURNING id',
      [id]
    );
    
    return result.rowCount > 0;
  }
  
  // Toggle favorite status
  async toggleFavorite(quoteId: number, userId: number): Promise<boolean> {
    // Check if the quote is already a favorite
    const checkResult = await db.query(
      'SELECT * FROM favorites WHERE user_id = $1 AND quote_id = $2',
      [userId, quoteId]
    );
    
    if (checkResult.rows.length > 0) {
      // If already a favorite, remove it
      await db.query(
        'DELETE FROM favorites WHERE user_id = $1 AND quote_id = $2',
        [userId, quoteId]
      );
      return false;
    } else {
      // If not a favorite, add it
      await db.query(
        'INSERT INTO favorites (user_id, quote_id) VALUES ($1, $2)',
        [userId, quoteId]
      );
      return true;
    }
  }
  
  // Get favorite status
  async isFavorite(quoteId: number, userId: number): Promise<boolean> {
    const result = await db.query(
      'SELECT * FROM favorites WHERE user_id = $1 AND quote_id = $2',
      [userId, quoteId]
    );
    
    return result.rows.length > 0;
  }
  
  // Get all tags
  async getAllTags(): Promise<string[]> {
    const result = await db.query(
      'SELECT name FROM tags ORDER BY name'
    );
    
    return result.rows.map(row => row.name);
  }
}

export default new QuoteModel();