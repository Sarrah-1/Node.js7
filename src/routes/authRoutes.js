import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { register, login, getMe } from '../controllers/authController.js';
import { authenticate } from '../middleware/auth.js';
import {
  registerValidation, loginValidation, handleValidation
} from '../middleware/validators.js';

const router = Router();
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many login attempts. Try again later.' }
});

router.post('/register', registerValidation, handleValidation, register);
router.post('/login', loginLimiter, loginValidation, handleValidation, login);
router.get('/me', authenticate, getMe);

export default router;
