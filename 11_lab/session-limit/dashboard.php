<?php
session_start();
include "config.php";

if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit();
}

$user_id = $_SESSION['user_id'];
$session_id = session_id();

// Check session timeout (5 min = 300 sec)
if (isset($_SESSION['LAST_ACTIVITY']) && (time() - $_SESSION['LAST_ACTIVITY'] > 300)) {

    // Delete session from DB
    mysqli_query($conn, "DELETE FROM user_sessions WHERE session_id='$session_id'");

    session_unset();
    session_destroy();

    echo "⏰ Session expired! Login again.";
    exit();
}

// Update last activity
$_SESSION['LAST_ACTIVITY'] = time();

// Update DB timestamp
mysqli_query($conn, "UPDATE user_sessions SET last_activity=NOW() WHERE session_id='$session_id'");
?>

<h2>Welcome to Dashboard</h2>
<a href="logout.php">Logout</a>