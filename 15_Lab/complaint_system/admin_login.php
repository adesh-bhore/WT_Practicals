<?php include 'db.php'; ?>

<link rel="stylesheet" href="style.css">

<div class="container">
<h2>Admin Login</h2>

<form method="POST">
    <input type="text" name="username" placeholder="Admin Username" required>
    <input type="password" name="password" placeholder="Password" required>
    <button type="submit" name="login">Login</button>
</form>

<?php
if (isset($_POST['login'])) {
    $u = $_POST['username'];
    $p = $_POST['password'];

    $res = $conn->query("SELECT * FROM admin WHERE username='$u' AND password='$p'");

    if ($res->num_rows > 0) {
        header("Location: admin_dashboard.php");
    } else {
        echo "Invalid Admin Login";
    }
}
?>
</div>