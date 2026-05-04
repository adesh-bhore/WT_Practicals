<?php
/**
 * Database Setup Script
 * Run this file once to create the database and tables
 */

// Database configuration
$host = 'localhost';
$db_user = 'root';
$db_pass = ''; // Empty password for XAMPP default

echo "<!DOCTYPE html>
<html lang='en'>
<head>
    <meta charset='UTF-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <title>Database Setup</title>
    <link rel='stylesheet' href='styles.css'>
</head>
<body>
    <header class='header'>
        <h1>DATABASE SETUP</h1>
    </header>
    <div class='container'>
        <div class='card full-width'>
            <div class='card-header'>
                <h2>INSTALLATION PROGRESS</h2>
            </div>
            <div class='card-body'>";

try {
    // Connect to MySQL without selecting a database
    $pdo = new PDO("mysql:host=$host", $db_user, $db_pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "<div class='badge-container'>
            <span class='badge badge-yellow'>STEP 1</span>
            <span class='badge badge-pink'>SUCCESS</span>
          </div>
          <p>✓ Connected to MySQL server</p><br>";
    
    // Create database
    $pdo->exec("CREATE DATABASE IF NOT EXISTS session_management");
    echo "<div class='badge-container'>
            <span class='badge badge-yellow'>STEP 2</span>
            <span class='badge badge-pink'>SUCCESS</span>
          </div>
          <p>✓ Database 'session_management' created</p><br>";
    
    // Select the database
    $pdo->exec("USE session_management");
    
    // Create users table
    $pdo->exec("CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_login TIMESTAMP NULL,
        INDEX idx_email (email)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    
    echo "<div class='badge-container'>
            <span class='badge badge-yellow'>STEP 3</span>
            <span class='badge badge-pink'>SUCCESS</span>
          </div>
          <p>✓ Table 'users' created</p><br>";
    
    // Create sessions table
    $pdo->exec("CREATE TABLE IF NOT EXISTS sessions (
        session_id VARCHAR(128) PRIMARY KEY,
        user_id INT NOT NULL,
        session_data TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
        INDEX idx_user_id (user_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
    
    echo "<div class='badge-container'>
            <span class='badge badge-yellow'>STEP 4</span>
            <span class='badge badge-pink'>SUCCESS</span>
          </div>
          <p>✓ Table 'sessions' created</p><br>";
    
    // Insert sample user (password: password123)
    $hashedPassword = '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';
    $stmt = $pdo->prepare("INSERT IGNORE INTO users (name, email, password) VALUES (?, ?, ?)");
    $stmt->execute(['John Doe', 'john@example.com', $hashedPassword]);
    
    echo "<div class='badge-container'>
            <span class='badge badge-yellow'>STEP 5</span>
            <span class='badge badge-pink'>SUCCESS</span>
          </div>
          <p>✓ Sample user created</p><br>";
    
    echo "<div class='info-section'>
            <h3>Setup Complete!</h3>
            <ul>
                <li>Database: session_management</li>
                <li>Tables: users, sessions</li>
                <li>Sample User: john@example.com / password123</li>
            </ul>
          </div>
          <br>
          <a href='index.html' class='btn'>Go to Application</a>";
    
} catch (PDOException $e) {
    echo "<div class='badge-container'>
            <span class='badge badge-pink'>ERROR</span>
          </div>
          <p style='color: #e75480;'>✗ Error: " . htmlspecialchars($e->getMessage()) . "</p>
          <br>
          <div class='info-section'>
            <h3>Troubleshooting:</h3>
            <ul>
                <li>Make sure MySQL/MariaDB is running</li>
                <li>Check your database credentials in setup.php</li>
                <li>Verify root user has permission to create databases</li>
                <li>If using XAMPP/WAMP, start MySQL service</li>
            </ul>
          </div>";
}

echo "      </div>
        </div>
    </div>
</body>
</html>";
?>
