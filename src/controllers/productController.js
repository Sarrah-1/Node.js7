import pool from '../config/db.js';

export const getProducts = async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, name, price, stock, created_at FROM products ORDER BY id DESC'
    );
    return res.json(rows);
  } catch (error) { return next(error); }
};

export const getProductById = async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      'SELECT id, name, price, stock, created_at FROM products WHERE id = ?',
      [req.params.id]
    );
    if (!rows.length) return res.status(404).json({ error: 'Product not found' });
    return res.json(rows[0]);
  } catch (error) { return next(error); }
};

export const createProduct = async (req, res, next) => {
  try {
    const { name, price, stock } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO products (name, price, stock) VALUES (?, ?, ?)',
      [name, price, stock]
    );
    return res.status(201).json({ message: 'Product created', id: result.insertId });
  } catch (error) { return next(error); }
};

export const updateProduct = async (req, res, next) => {
  try {
    const { name, price, stock } = req.body;
    const [result] = await pool.execute(
      'UPDATE products SET name = ?, price = ?, stock = ? WHERE id = ?',
      [name, price, stock, req.params.id]
    );
    if (!result.affectedRows) return res.status(404).json({ error: 'Product not found' });
    return res.json({ message: 'Product updated successfully' });
  } catch (error) { return next(error); }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const [result] = await pool.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ error: 'Product not found' });
    return res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) { return next(error); }
};
