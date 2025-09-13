import { Router } from 'express';
import userRoutes from './userRoutes';
import quoteRoutes from './quoteRoutes';

const router = Router();

/**
 * Setup all API routes
 */
const setupRoutes = (app: Router) => {
  // API routes
  app.use('/api/auth', userRoutes);
  app.use('/api/quotes', quoteRoutes);
  
  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.status(200).json({
      status: 'ok',
      timestamp: new Date().toISOString()
    });
  });
  
  return app;
};

export default setupRoutes;