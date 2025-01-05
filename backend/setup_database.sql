
CREATE DATABASE ecomm;


USE Ecomm;


CREATE TABLE members (
    id CHAR(255) NOT NULL PRIMARY KEY,
    fname VARCHAR(50) NOT NULL,
    lname VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    mobile VARCHAR(15) NOT NULL,
    role VARCHAR(10) DEFAULT 'user'
);


CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);


INSERT INTO categories (name) VALUES
('Healthcare'),
('Furniture'),
('Home Decor'),
('Electronics');

CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    category_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);

INSERT INTO products (name, price, category_id, created_at, updated_at) VALUES
('Bandages', 29.99, 1, NOW(), NOW()),
('Stethoscope', 15.49, 1, NOW(), NOW()),
('Blood Pressure Monitor', 99.99, 1, NOW(), NOW()),
('Sofa Set', 199.99, 2, NOW(), NOW()),
('Dining Table', 249.99, 2, NOW(), NOW()),
('Office Chair', 129.99, 2, NOW(), NOW()),
('Wall Clock', 49.99, 3, NOW(), NOW()),
('Flower Vase', 39.99, 3, NOW(), NOW()),
('Curtains', 19.99, 3, NOW(), NOW()),
('Smartphone', 499.99, 4, NOW(), NOW()),
('Laptop', 299.99, 4, NOW(), NOW()),
('Headphones', 99.99, 4, NOW(), NOW());
