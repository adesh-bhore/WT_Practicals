Open phpMyAdmin → SQL tab → run:

CREATE DATABASE demo_db;

USE demo_db;

CREATE TABLE student(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100)
);