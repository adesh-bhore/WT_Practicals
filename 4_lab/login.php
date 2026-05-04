<?php
// Start session
session_start();

// Include configuration
require_once 'config.php';

// Process POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    
    $errors = [];
    
    // Validation
    if (empty($email)) {
        $errors[] = "Email is required";
    } elseif (!validateEmail($email)) {
        $errors[] = "Invalid email format";
    }
    
    if (empty($password)) {
        $errors[] = "Password is required";
    }
    
    if (empty($errors)) {
        try {
            // Create database connection
            $pdo = getDBConnection();
            
            // Get user by email
            $stmt = $pdo->prepare("SELECT id, name, email, password FROM users WHERE email = ?");
            $stmt->execute([$email]);
            
            if ($stmt->rowCount() > 0) {
                $user = $stmt->fetch(PDO::FETCH_ASSOC);
                
                // Verify password
                if (password_verify($password, $user['password'])) {
                    // Create session
                    $_SESSION['user_id'] = $user['id'];
                    $_SESSION['user_name'] = $user['name'];
                    $_SESSION['user_email'] = $user['email'];
                    $_SESSION['logged_in'] = true;
                    $_SESSION['login_time'] = time();
                    
                    // Create cookies
                    createUserCookie('username', $user['name'], 30);
                    createUserCookie('user_email', $user['email'], 30);
                    createUserCookie('session_id', session_id(), 30);
                    
                    // Update last login
                    $updateStmt = $pdo->prepare("UPDATE users SET last_login = NOW() WHERE id = ?");
                    $updateStmt->execute([$user['id']]);
                    
                    // Redirect to dashboard
                    header('Location: dashboard.php');
                    exit();
                } else {
                    $errors[] = "Invalid password";
                }
            } else {
                $errors[] = "Email not found";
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
            <title>Login Error</title>
            <link rel='stylesheet' href='styles.css'>
        </head>
        <body>
            <header class='header'>
                <h1>LOGIN ERROR</h1>
            </header>
            <div class='container'>
                <div class='card full-width'>
                    <div class='card-header'>
                        <h2>AUTHENTICATION FAILED</h2>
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
