<?php
// Start session
session_start();

// Unset all session variables
$_SESSION = array();

// Delete session cookie
if (isset($_COOKIE[session_name()])) {
    setcookie(session_name(), '', time() - 3600, '/');
}

// Delete custom cookies
setcookie('username', '', time() - 3600, '/');
setcookie('user_email', '', time() - 3600, '/');
setcookie('session_id', '', time() - 3600, '/');

// Destroy session
session_destroy();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Logged Out</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="header">
        <h1>LOGOUT SUCCESSFUL</h1>
    </header>

    <div class="container">
        <div class="card full-width">
            <div class="card-header">
                <h2>SESSION TERMINATED</h2>
            </div>
            <div class="card-body">
                <div class="badge-container">
                    <span class="badge badge-yellow">LOGGED OUT</span>
                    <span class="badge badge-pink">SESSION CLEARED</span>
                </div>
                
                <div class="info-section">
                    <h3>What happened:</h3>
                    <ul>
                        <li>Session data cleared from server</li>
                        <li>All cookies deleted from browser</li>
                        <li>User logged out successfully</li>
                    </ul>
                </div>

                <br>
                <a href="index.html" class="btn">Return to Login</a>
            </div>
        </div>
    </div>
</body>
</html>
