CREATE DATABASE IF NOT EXISTS lab6_products
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE lab6_products;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Après avoir créé un compte via POST /api/auth/register,
-- utilisez cette commande pour lui donner le rôle ADMIN :
-- UPDATE users SET role = 'ADMIN' WHERE email = 'admin@test.com';
