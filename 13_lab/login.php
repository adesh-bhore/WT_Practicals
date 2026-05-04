<?php
session_start();
require_once 'db.php';

$message = '';
$messageType = '';
$rememberedUser = $_COOKIE['remember_user'] ?? '';
$enteredUser = $rememberedUser;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = trim($_POST['username'] ?? '');
    $password = $_POST['password'] ?? '';
    $enteredUser = $username;

    if ($username === '' || $password === '') {
        $message = 'Please enter both username and password.';
        $messageType = 'error';
    } else {
        $stmt = $conn->prepare('SELECT id, username, password_hash FROM users WHERE username = ?');
        $stmt->bind_param('s', $username);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($row = $result->fetch_assoc()) {
            if (password_verify($password, $row['password_hash'])) {
                $_SESSION['user_id'] = $row['id'];
                $_SESSION['username'] = $row['username'];

                $lastLogin = date('Y-m-d H:i:s');
                $update = $conn->prepare('UPDATE users SET last_login = ? WHERE id = ?');
                $update->bind_param('si', $lastLogin, $row['id']);
                $update->execute();

                setcookie('remember_user', $row['username'], time() + (7 * 24 * 60 * 60), '/');
                setcookie('last_login', $lastLogin, time() + (7 * 24 * 60 * 60), '/');

                header('Location: dashboard.php');
                exit;
            }
        }

        $message = 'Invalid username or password.';
        $messageType = 'error';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
<div class="page">
    <div class="card">
        <h1>Login</h1>
        <p class="subtitle">Use your registered username and password.</p>

        <?php if ($rememberedUser !== ''): ?>
            <div class="hint">Welcome back, <?php echo htmlspecialchars($rememberedUser); ?>.</div>
        <?php endif; ?>

        <?php if ($message !== ''): ?>
            <div class="alert <?php echo htmlspecialchars($messageType); ?>">
                <?php echo htmlspecialchars($message); ?>
            </div>
        <?php endif; ?>

        <form method="post" action="">
            <label>Username</label>
            <input type="text" name="username" value="<?php echo htmlspecialchars($enteredUser); ?>" required>

            <label>Password</label>
            <input type="password" name="password" required>

            <button type="submit">Login</button>
        </form>

        <div class="links">
            <a href="register.php">Create a new account</a>
        </div>
    </div>
</div>
</body>
</html>
