import jwt from 'jsonwebtoken';
import pool from '../config/db.js';
import { hashPassword, verifyPassword } from '../utils/password.js';

export const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    const [existing] = await pool.execute(
      'SELECT id FROM users WHERE email = ? OR username = ?',
      [email, username]
    );
    if (existing.length) {
      return res.status(409).json({ error: 'Email or username already exists' });
    }

    const hashedPassword = await hashPassword(password);
    const [result] = await pool.execute(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashedPassword]
    );

    return res.status(201).json({
      message: 'User created successfully',
      id: result.insertId,
      role: 'USER'
    });
  } catch (error) {
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const [users] = await pool.execute(
      'SELECT id, username, email, password, role FROM users WHERE email = ?',
      [email]
    );

    if (!users.length || !(await verifyPassword(password, users[0].password))) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
    );

    return res.json({
      message: 'Login successful',
      token,
      tokenType: 'Bearer',
      expiresIn: process.env.JWT_EXPIRES_IN || '1h',
      user: { id: user.id, username: user.username, email: user.email, role: user.role }
    });
  } catch (error) {
    return next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, username, email, role, created_at FROM users WHERE id = ?',
      [req.user.id]
    );
    if (!users.length) return res.status(404).json({ error: 'User not found' });
    return res.json(users[0]);
  } catch (error) {
    return next(error);
  }
};
