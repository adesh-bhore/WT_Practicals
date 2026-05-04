CREATE DATABASE IF NOT EXISTS student_db;

USE student_db;

CREATE TABLE IF NOT EXISTS results (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50),
  course VARCHAR(50),
  subject VARCHAR(50),
  mse INT,
  ese INT
);

TRUNCATE TABLE results;

INSERT INTO results (name, course, subject, mse, ese) VALUES
('Ruhi', 'BTech IT', 'DBMS', 20, 60),
('Ruhi', 'BTech IT', 'CN', 18, 50),
('Ruhi', 'BTech IT', 'OS', 25, 65),
('Ruhi', 'BTech IT', 'SE', 22, 55);
