import express from 'express';
import cors from 'cors';
import setupRoutes from './routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import config from './config';

// Create Express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration
app.use(cors({
  origin: config.cors.origin,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Setup API routes
setupRoutes(app);

// Error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;