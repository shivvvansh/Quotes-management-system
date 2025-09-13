import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { ApiError } from '../middleware/errorHandler';
import User from '../models/User';
import config from '../config';
import { z } from 'zod';

// Input validation schemas
const registerSchema = z.object({
  username: z.string().min(3).max(50),
  email: z.string().email(),
  password: z.string().min(6),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export default {
  /**
   * Register a new user
   */
  async register(req: Request, res: Response) {
    try {
      // Validate input
      const { username, email, password } = registerSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        throw ApiError.conflict('Email already in use');
      }
      
      const existingUsername = await User.findByUsername(username);
      if (existingUsername) {
        throw ApiError.conflict('Username already taken');
      }
      
      // Create user (password hashing is handled in the model)
      const user = await User.create({
        username,
        email,
        password,
        role: 'user', // Default role
      });
      
      // Generate JWT token
      const token = jwt.sign(
        { 
          id: user.id, 
          username: user.username, 
          email: user.email,
          role: user.role
        },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn }
      );
      
      // Return user data and token (exclude password)
      res.status(201).json({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
        },
        token,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw ApiError.badRequest('Invalid input data', error.errors);
      }
      throw error;
    }
  },
  
  /**
   * Login a user
   */
  async login(req: Request, res: Response) {
    try {
      // Validate input
      const { email, password } = loginSchema.parse(req.body);
      
      // Find user by email
      const user = await User.findByEmail(email);
      if (!user) {
        throw ApiError.unauthorized('Invalid email or password');
      }
      
      // Verify password
      const isPasswordValid = await User.verifyPassword(password, user.password);
      if (!isPasswordValid) {
        throw ApiError.unauthorized('Invalid email or password');
      }
      
      // Generate JWT token
      const token = jwt.sign(
        { 
          id: user.id, 
          username: user.username, 
          email: user.email,
          role: user.role
        },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn }
      );
      
      // Return user data and token (exclude password)
      res.status(200).json({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          role: user.role,
        },
        token,
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw ApiError.badRequest('Invalid input data', error.errors);
      }
      throw error;
    }
  },
  
  /**
   * Get current user profile
   */
  async getProfile(req: Request, res: Response) {
    try {
      // req.user is set by the authenticateToken middleware
      if (!req.user) {
        throw ApiError.unauthorized();
      }
      
      // Get user data from database
      const user = await User.findById(req.user.id);
      if (!user) {
        throw ApiError.notFound('User not found');
      }
      
      // Return user data (exclude password)
      res.status(200).json({ user });
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Update user profile
   */
  async updateProfile(req: Request, res: Response) {
    try {
      if (!req.user) {
        throw ApiError.unauthorized();
      }
      
      // Validate input
      const updateSchema = z.object({
        username: z.string().min(3).max(50).optional(),
        email: z.string().email().optional(),
        password: z.string().min(6).optional(),
      });
      
      const validatedData = updateSchema.parse(req.body);
      
      // Check if username is taken
      if (validatedData.username) {
        const existingUser = await User.findByUsername(validatedData.username);
        if (existingUser && existingUser.id !== req.user.id) {
          throw ApiError.conflict('Username already taken');
        }
      }
      
      // Check if email is taken
      if (validatedData.email) {
        const existingUser = await User.findByEmail(validatedData.email);
        if (existingUser && existingUser.id !== req.user.id) {
          throw ApiError.conflict('Email already in use');
        }
      }
      
      // Update user
      const updatedUser = await User.update(req.user.id, validatedData);
      if (!updatedUser) {
        throw ApiError.notFound('User not found');
      }
      
      // Return updated user data
      res.status(200).json({ user: updatedUser });
    } catch (error) {
      if (error instanceof z.ZodError) {
        throw ApiError.badRequest('Invalid input data', error.errors);
      }
      throw error;
    }
  },
};