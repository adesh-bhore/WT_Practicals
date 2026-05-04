<?php
$host = 'localhost';
$user = 'root';
$pass = '';
$port = 3307;
$dbname = 'lab_login_db';

$conn = new mysqli($host, $user, $pass, $dbname, $port);

if ($conn->connect_error) {
    die('Database connection failed: ' . $conn->connect_error);
}

$conn->set_charset('utf8mb4');
?>
