<?php
// Start session
session_start();

// Check if user is logged in
if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    header('Location: index.html');
    exit();
}

// Get user data from session
$userName = $_SESSION['user_name'] ?? 'Guest';
$userEmail = $_SESSION['user_email'] ?? '';
$sessionId = session_id();
$loginTime = $_SESSION['login_time'] ?? time();

// Get cookie data
$cookieUsername = $_COOKIE['username'] ?? 'Not set';
$cookieEmail = $_COOKIE['user_email'] ?? 'Not set';
$cookieSessionId = $_COOKIE['session_id'] ?? 'Not set';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard - Session Management</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="header">
        <h1>USER DASHBOARD</h1>
    </header>

    <div class="container">
        <div class="search-bar">
            <input type="text" placeholder="Welcome, <?php echo htmlspecialchars($userName); ?>!" readonly>
        </div>

        <div class="cards-container">
            <!-- Session Information Card -->
            <div class="card">
                <div class="card-header">
                    <h2>SESSION INFORMATION</h2>
                </div>
                <div class="card-body">
                    <div class="badge-container">
                        <span class="badge badge-yellow">ACTIVE SESSION</span>
                        <span class="badge badge-pink">LOGGED IN</span>
                    </div>
                    
                    <div class="info-section">
                        <h3>Session Details:</h3>
                        <ul>
                            <li><strong>Name:</strong> <?php echo htmlspecialchars($userName); ?></li>
                            <li><strong>Email:</strong> <?php echo htmlspecialchars($userEmail); ?></li>
                            <li><strong>Session ID:</strong> <?php echo htmlspecialchars($sessionId); ?></li>
                            <li><strong>Login Time:</strong> <?php echo date('Y-m-d H:i:s', $loginTime); ?></li>
                            <li><strong>Session Duration:</strong> <?php echo round((time() - $loginTime) / 60, 2); ?> minutes</li>
                        </ul>
                    </div>
                </div>
            </div>

            <!-- Cookie Information Card -->
            <div class="card">
                <div class="card-header">
                    <h2>COOKIE INFORMATION</h2>
                </div>
                <div class="card-body">
                    <div class="badge-container">
                        <span class="badge badge-yellow">STORED DATA</span>
                        <span class="badge badge-pink">CLIENT SIDE</span>
                    </div>
                    
                    <div class="info-section">
                        <h3>Cookie Values:</h3>
                        <ul>
                            <li><strong>Username Cookie:</strong> <?php echo htmlspecialchars($cookieUsername); ?></li>
                            <li><strong>Email Cookie:</strong> <?php echo htmlspecialchars($cookieEmail); ?></li>
                            <li><strong>Session ID Cookie:</strong> <?php echo htmlspecialchars(substr($cookieSessionId, 0, 20)); ?>...</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>

        <!-- Actions Card -->
        <div class="card full-width">
            <div class="card-header">
                <h2>AVAILABLE ACTIONS</h2>
            </div>
            <div class="card-body">
                <div class="badge-container">
                    <span class="badge badge-yellow">USER ACTIONS</span>
                </div>
                
                <div style="display: flex; gap: 15px; margin-top: 20px;">
                    <a href="logout.php" class="btn">Logout</a>
                    <a href="index.html" class="btn">Back to Home</a>
                </div>

                <div class="info-section">
                    <h3>Session Management Features:</h3>
                    <ul>
                        <li>Session data stored server-side in PHP $_SESSION</li>
                        <li>User information stored in cookies for persistence</li>
                        <li>Secure logout clears both session and cookies</li>
                        <li>Automatic session validation on protected pages</li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
