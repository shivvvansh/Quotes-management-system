import { Router } from 'express';
import quoteController from '../controllers/quoteController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Public routes
router.get('/', quoteController.getQuotes);
router.get('/tags', quoteController.getTags);
router.get('/:id', quoteController.getQuoteById);

// Protected routes
router.post('/', authenticateToken, quoteController.createQuote);
router.put('/:id', authenticateToken, quoteController.updateQuote);
router.delete('/:id', authenticateToken, quoteController.deleteQuote);
router.post('/:id/favorite', authenticateToken, quoteController.toggleFavorite);

export default router;