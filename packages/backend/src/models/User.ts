import db from '../config/database';
import bcrypt from 'bcryptjs';

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
  created_at: Date;
  updated_at: Date;
}

export interface UserInput {
  username: string;
  email: string;
  password: string;
  role?: 'admin' | 'user';
}

export interface UserOutput {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'user';
  created_at: Date;
  updated_at: Date;
}

class UserModel {
  // Find user by ID
  async findById(id: number): Promise<UserOutput | null> {
    try {
      const result = await db.query(
        'SELECT id, username, email, role, created_at, updated_at FROM users WHERE id = $1',
        [id]
      );
      
      return result.rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  // Find user by email
  async findByEmail(email: string): Promise<User | null> {
    try {
      const result = await db.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
      );
      
      return result.rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  // Find user by username
  async findByUsername(username: string): Promise<User | null> {
    try {
      const result = await db.query(
        'SELECT * FROM users WHERE username = $1',
        [username]
      );
      
      return result.rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  // Create a new user
  async create(userData: UserInput): Promise<UserOutput> {
    try {
      // Hash the password
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(userData.password, salt);
      
      // Default role to 'user' if not provided
      const role = userData.role || 'user';
      
      const result = await db.query(
        'INSERT INTO users (username, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, username, email, role, created_at, updated_at',
        [userData.username, userData.email, hashedPassword, role]
      );
      
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Update user
  async update(id: number, userData: Partial<UserInput>): Promise<UserOutput | null> {
    try {
      // Start building the query
      let query = 'UPDATE users SET ';
      const values: any[] = [];
      let paramCount = 1;
      
      // Add fields to update
      if (userData.username) {
        query += `username = $${paramCount}, `;
        values.push(userData.username);
        paramCount++;
      }
      
      if (userData.email) {
        query += `email = $${paramCount}, `;
        values.push(userData.email);
        paramCount++;
      }
      
      if (userData.password) {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(userData.password, salt);
        query += `password = $${paramCount}, `;
        values.push(hashedPassword);
        paramCount++;
      }
      
      if (userData.role) {
        query += `role = $${paramCount}, `;
        values.push(userData.role);
        paramCount++;
      }
      
      // Remove trailing comma and space
      query = query.slice(0, -2);
      
      // Add WHERE clause and RETURNING
      query += ` WHERE id = $${paramCount} RETURNING id, username, email, role, created_at, updated_at`;
      values.push(id);
      
      // Execute the query
      const result = await db.query(query, values);
      
      return result.rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  // Delete user
  async delete(id: number): Promise<boolean> {
    try {
      const result = await db.query(
        'DELETE FROM users WHERE id = $1 RETURNING id',
        [id]
      );
      
      return result.rowCount > 0;
    } catch (error) {
      throw error;
    }
  }

  // Verify password
  async verifyPassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    try {
      return await bcrypt.compare(plainPassword, hashedPassword);
    } catch (error) {
      throw error;
    }
  }
}

export default new UserModel();