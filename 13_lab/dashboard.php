<?php
require_once 'auth.php';
require_once 'db.php';

$username = $_SESSION['username'] ?? 'User';
$lastLoginCookie = $_COOKIE['last_login'] ?? 'Not available';

$stmt = $conn->prepare('SELECT email, created_at, last_login FROM users WHERE id = ?');
$stmt->bind_param('i', $_SESSION['user_id']);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();

if (!$user) {
    header('Location: logout.php');
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="page">
    <div class="card">
        <h1>Dashboard</h1>
        <p class="subtitle">You are successfully logged in using session handling and MySQL.</p>

        <div class="profile-box">
            <p><strong>Username:</strong> <?php echo htmlspecialchars($username); ?></p>
            <p><strong>Email:</strong> <?php echo htmlspecialchars($user['email'] ?? ''); ?></p>
            <p><strong>Account Created:</strong> <?php echo htmlspecialchars($user['created_at'] ?? ''); ?></p>
            <p><strong>Last Login:</strong> <?php echo htmlspecialchars($user['last_login'] ?? $lastLoginCookie); ?></p>
        </div>

        <div class="links">
            <a href="logout.php" class="logout">Logout</a>
        </div>
    </div>
</div>
</body>
</html>
