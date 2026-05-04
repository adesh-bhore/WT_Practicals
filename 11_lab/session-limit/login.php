<?php
session_start();
include "config.php";

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $username = $_POST['username'];
    $password = $_POST['password'];

    $query = "SELECT * FROM users WHERE username='$username' AND password='$password'";
    $result = mysqli_query($conn, $query);

    if (mysqli_num_rows($result) == 1) {

        $user = mysqli_fetch_assoc($result);
        $user_id = $user['id'];

        // Remove expired sessions (older than 5 minutes)
        mysqli_query($conn, "DELETE FROM user_sessions WHERE last_activity < (NOW() - INTERVAL 5 MINUTE)");

        // Count active sessions
        $check = mysqli_query($conn, "SELECT * FROM user_sessions WHERE user_id=$user_id");

        if (mysqli_num_rows($check) >= 3) {
            echo "❌ Maximum 3 sessions allowed!";
        } else {
            // Create session
            $_SESSION['user_id'] = $user_id;

            $session_id = session_id();

            mysqli_query($conn, "INSERT INTO user_sessions (user_id, session_id) VALUES ($user_id, '$session_id')");

            header("Location: dashboard.php");
        }
    } else {
        echo "Invalid login!";
    }
}
?>

<form method="POST">
    Username: <input type="text" name="username"><br><br>
    Password: <input type="password" name="password"><br><br>
    <button type="submit">Login</button>
</form>