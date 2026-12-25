import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './src/routes/authRoutes.js';
import productRoutes from './src/routes/productRoutes.js';
import { authenticate } from './src/middleware/auth.js';

dotenv.config();

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET is missing or too short. Configure it in .env (minimum 32 characters).');
}

const app = express();
app.use(cors({
  origin: process.env.CORS_ORIGIN === '*' ? '*' : process.env.CORS_ORIGIN
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'LAB 7 API - JWT Authentication is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', authenticate, productRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'Resource already exists' });
  }
  return res.status(500).json({ error: 'Internal Server Error' });
});

const PORT = Number(process.env.PORT || 3000);
app.listen(PORT, () => console.log(`Server running: http://localhost:${PORT}`));
