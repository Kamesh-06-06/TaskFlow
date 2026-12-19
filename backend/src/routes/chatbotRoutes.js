import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import * as chatbotController from '../controllers/chatbotController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { validateChatMessage } from '../middleware/validateMiddleware.js';

const router = Router();

const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many AI requests. Please wait a minute before trying again.',
  },
});

router.use(authenticate);

router.post('/', aiLimiter, validateChatMessage, chatbotController.sendMessage);
router.get('/history', chatbotController.getHistory);

export default router;
