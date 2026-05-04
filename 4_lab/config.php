<?php
/**
 * Database Configuration File
 * Update these settings according to your MySQL setup
 */

// Database connection settings
define('DB_HOST', 'localhost');
define('DB_NAME', 'session_management');
define('DB_USER', 'root');
define('DB_PASS', ''); // Empty password for XAMPP default

// Cookie settings
define('COOKIE_EXPIRE_DAYS', 30);
define('COOKIE_PATH', '/');

// Session settings
define('SESSION_TIMEOUT', 3600); // 1 hour in seconds

/**
 * Get database connection
 * @return PDO
 */
function getDBConnection() {
    try {
        $pdo = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false
            ]
        );
        return $pdo;
    } catch (PDOException $e) {
        die("Database connection failed: " . $e->getMessage() . 
            "<br><br>Please check your database configuration in config.php");
    }
}

/**
 * Create user cookie
 */
function createUserCookie($name, $value, $days = COOKIE_EXPIRE_DAYS) {
    $expire = time() + ($days * 24 * 60 * 60);
    setcookie($name, $value, $expire, COOKIE_PATH);
}

/**
 * Validate email format
 */
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}
?>
