<?php
// Start session
session_start();

// Include configuration
require_once 'config.php';

// Process POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    
    $errors = [];
    
    // Validation
    if (empty($name)) {
        $errors[] = "Name is required";
    }
    
    if (empty($email)) {
        $errors[] = "Email is required";
    } elseif (!validateEmail($email)) {
        $errors[] = "Invalid email format";
    }
    
    if (empty($password)) {
        $errors[] = "Password is required";
    } elseif (strlen($password) < 6) {
        $errors[] = "Password must be at least 6 characters";
    }
    
    if (empty($errors)) {
        try {
            // Create database connection
            $pdo = getDBConnection();
            
            // Check if email already exists
            $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
            $stmt->execute([$email]);
            
            if ($stmt->rowCount() > 0) {
                $errors[] = "Email already registered";
            } else {
                // Hash password
                $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
                
                // Insert user
                $stmt = $pdo->prepare("INSERT INTO users (name, email, password, created_at) VALUES (?, ?, ?, NOW())");
                $stmt->execute([$name, $email, $hashedPassword]);
                
                // Create session
                $_SESSION['user_id'] = $pdo->lastInsertId();
                $_SESSION['user_name'] = $name;
                $_SESSION['user_email'] = $email;
                $_SESSION['logged_in'] = true;
                
                // Create cookies
                createUserCookie('username', $name, 30);
                createUserCookie('user_email', $email, 30);
                createUserCookie('session_id', session_id(), 30);
                
                // Redirect to dashboard
                header('Location: dashboard.php');
                exit();
            }
        } catch (PDOException $e) {
            $errors[] = "Database error: " . $e->getMessage();
        }
    }
    
    // If there are errors, display them
    if (!empty($errors)) {
        echo "<!DOCTYPE html>
        <html lang='en'>
        <head>
            <meta charset='UTF-8'>
            <meta name='viewport' content='width=device-width, initial-scale=1.0'>
            <title>Registration Error</title>
            <link rel='stylesheet' href='styles.css'>
        </head>
        <body>
            <header class='header'>
                <h1>REGISTRATION ERROR</h1>
            </header>
            <div class='container'>
                <div class='card full-width'>
                    <div class='card-header'>
                        <h2>ERRORS FOUND</h2>
                    </div>
                    <div class='card-body'>
                        <div class='badge-container'>
                            <span class='badge badge-pink'>ERROR</span>
                        </div>
                        <ul>";
        foreach ($errors as $error) {
            echo "<li style='color: #e75480; padding: 10px;'>$error</li>";
        }
        echo "      </ul>
                        <br>
                        <a href='index.html' class='btn'>Go Back</a>
                    </div>
                </div>
            </div>
        </body>
        </html>";
    }
} else {
    // Redirect to index if accessed directly
    header('Location: index.html');
    exit();
}
?>
