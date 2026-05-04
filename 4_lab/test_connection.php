<?php
/**
 * Database Connection Test
 * This script helps you test different MySQL passwords
 */

// Test configurations
$test_configs = [
    ['host' => 'localhost', 'user' => 'root', 'pass' => ''],
    ['host' => 'localhost', 'user' => 'root', 'pass' => 'Adesh@123'],
    ['host' => 'localhost', 'user' => 'root', 'pass' => 'root'],
    ['host' => 'localhost', 'user' => 'root', 'pass' => 'password'],
    ['host' => '127.0.0.1', 'user' => 'root', 'pass' => ''],
    ['host' => '127.0.0.1', 'user' => 'root', 'pass' => 'Adesh@123'],
];

echo "<!DOCTYPE html>
<html lang='en'>
<head>
    <meta charset='UTF-8'>
    <meta name='viewport' content='width=device-width, initial-scale=1.0'>
    <title>Database Connection Test</title>
    <link rel='stylesheet' href='styles.css'>
</head>
<body>
    <header class='header'>
        <h1>DATABASE CONNECTION TEST</h1>
    </header>
    <div class='container'>
        <div class='card full-width'>
            <div class='card-header'>
                <h2>TESTING CONNECTIONS</h2>
            </div>
            <div class='card-body'>";

$success = false;
$working_config = null;

foreach ($test_configs as $index => $config) {
    $host = $config['host'];
    $user = $config['user'];
    $pass = $config['pass'];
    $pass_display = empty($pass) ? '(empty)' : $pass;
    
    echo "<div class='badge-container'>
            <span class='badge badge-yellow'>TEST " . ($index + 1) . "</span>";
    
    try {
        $pdo = new PDO("mysql:host=$host", $user, $pass);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        echo "<span class='badge badge-pink'>SUCCESS</span>
          </div>
          <p style='color: green;'>✓ Connected with: Host=$host, User=$user, Password=$pass_display</p><br>";
        
        $success = true;
        $working_config = $config;
        break; // Stop on first success
        
    } catch (PDOException $e) {
        echo "<span class='badge badge-pink'>FAILED</span>
          </div>
          <p style='color: #e75480;'>✗ Failed: Host=$host, User=$user, Password=$pass_display</p>
          <p style='font-size: 12px; color: #666;'>Error: " . htmlspecialchars($e->getMessage()) . "</p><br>";
    }
}

if ($success && $working_config) {
    echo "<div class='info-section'>
            <h3>✓ Working Configuration Found!</h3>
            <ul>
                <li><strong>Host:</strong> {$working_config['host']}</li>
                <li><strong>User:</strong> {$working_config['user']}</li>
                <li><strong>Password:</strong> " . (empty($working_config['pass']) ? '(empty)' : $working_config['pass']) . "</li>
            </ul>
            <br>
            <p><strong>Next Steps:</strong></p>
            <ol style='padding-left: 20px;'>
                <li>Update config.php with these credentials</li>
                <li>Update setup.php with these credentials</li>
                <li>Run setup.php to create the database</li>
            </ol>
          </div>";
    
    // Show the exact code to update
    echo "<div class='info-section'>
            <h3>Copy this to config.php:</h3>
            <pre style='background: #f5f5f5; padding: 15px; border: 2px solid #000; overflow-x: auto;'>
define('DB_HOST', '{$working_config['host']}');
define('DB_NAME', 'session_management');
define('DB_USER', '{$working_config['user']}');
define('DB_PASS', '{$working_config['pass']}');</pre>
          </div>";
    
} else {
    echo "<div class='info-section'>
            <h3>❌ No Working Configuration Found</h3>
            <p>Please check:</p>
            <ul>
                <li>MySQL service is running (check XAMPP Control Panel)</li>
                <li>Your MySQL root password</li>
                <li>MySQL is listening on localhost:3306</li>
            </ul>
            <br>
            <p><strong>To reset MySQL password in XAMPP:</strong></p>
            <ol style='padding-left: 20px;'>
                <li>Stop MySQL in XAMPP Control Panel</li>
                <li>Open XAMPP Shell</li>
                <li>Run: mysqladmin -u root password NEWPASSWORD</li>
                <li>Start MySQL again</li>
            </ol>
          </div>";
}

echo "      </div>
        </div>
    </div>
</body>
</html>";
?>
