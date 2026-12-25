import { body, validationResult } from 'express-validator';

export const registerValidation = [
  body('username').trim().isLength({ min: 3, max: 50 })
    .withMessage('Username must contain 3 to 50 characters'),
  body('email').trim().isEmail().withMessage('Invalid email')
    .normalizeEmail(),
  body('password').isLength({ min: 6, max: 72 })
    .withMessage('Password must contain at least 6 characters')
];

export const loginValidation = [
  body('email').trim().isEmail().withMessage('Invalid email').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required')
];

export const productValidation = [
  body('name').trim().notEmpty().withMessage('Name is required')
    .isLength({ max: 120 }).withMessage('Name is too long'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('stock').isInt({ min: 0 }).withMessage('Stock must be a positive integer')
];

export const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return next();
};
