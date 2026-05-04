CREATE DATABASE IF NOT EXISTS bookstore_db;
USE bookstore_db;

DROP TABLE IF EXISTS books;
DROP TABLE IF EXISTS app_users;

CREATE TABLE app_users (
    id BIGINT NOT NULL AUTO_INCREMENT,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL,
    password VARCHAR(100) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'USER',
    PRIMARY KEY (id),
    UNIQUE KEY uk_app_users_email (email)
);

CREATE TABLE books (
    id BIGINT NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) DEFAULT NULL,
    author VARCHAR(255) DEFAULT NULL,
    category VARCHAR(255) DEFAULT NULL,
    price DOUBLE DEFAULT NULL,
    image_url VARCHAR(500) DEFAULT NULL,
    description VARCHAR(1000) DEFAULT NULL,
    PRIMARY KEY (id)
);

INSERT INTO app_users (full_name, email, password, phone, role) VALUES
('Admin User', 'admin@booknest.com', 'admin123', '9876543210', 'ADMIN');
