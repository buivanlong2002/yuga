-- Create databases for microservices
CREATE DATABASE IF NOT EXISTS products_db;
CREATE DATABASE IF NOT EXISTS cart_db;
CREATE DATABASE IF NOT EXISTS checkout_db;
CREATE DATABASE IF NOT EXISTS login_db;

-- Create user and grant privileges
CREATE USER IF NOT EXISTS 'yuga'@'%' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON products_db.* TO 'yuga'@'%';
GRANT ALL PRIVILEGES ON cart_db.* TO 'yuga'@'%';
GRANT ALL PRIVILEGES ON checkout_db.* TO 'yuga'@'%';
GRANT ALL PRIVILEGES ON login_db.* TO 'yuga'@'%';
FLUSH PRIVILEGES;

-- Use products_db
USE products_db;

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(100),
    stock_quantity INT DEFAULT 0,
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample products
INSERT INTO products (name, description, price, category, stock_quantity, image_url) VALUES
('iPhone 15 Pro', 'Latest iPhone with advanced features', 999.99, 'Electronics', 50, 'https://example.com/iphone15.jpg'),
('MacBook Air M2', 'Powerful laptop with M2 chip', 1299.99, 'Electronics', 30, 'https://example.com/macbook.jpg'),
('Nike Air Max', 'Comfortable running shoes', 129.99, 'Sports', 100, 'https://example.com/nike.jpg'),
('Samsung Galaxy S24', 'Android flagship smartphone', 899.99, 'Electronics', 40, 'https://example.com/samsung.jpg');

-- Use cart_db
USE cart_db;

-- Create cart table
CREATE TABLE IF NOT EXISTS cart (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_product_id (product_id)
);

-- Use checkout_db
USE checkout_db;

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING',
    shipping_address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id)
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    INDEX idx_order_id (order_id)
);

-- Use login_db
USE login_db;

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_email (email)
);

-- Insert sample user (password: password123)
INSERT INTO users (username, email, password, role) VALUES
('admin', 'admin@yuga.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'ADMIN'),
('user1', 'user1@yuga.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'USER');
