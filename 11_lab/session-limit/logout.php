<?php
session_start();
include "config.php";

$session_id = session_id();

// Remove session from DB
mysqli_query($conn, "DELETE FROM user_sessions WHERE session_id='$session_id'");

session_unset();
session_destroy();

header("Location: login.php");
?>