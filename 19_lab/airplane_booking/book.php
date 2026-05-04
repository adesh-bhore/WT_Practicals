<?php
session_start();

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $seat = $_POST['seat'];

    if ($seat >= 1 && $seat <= 20) {
        if ($_SESSION['seats'][$seat] == "Available") {
            $_SESSION['seats'][$seat] = "Booked";
            echo "<script>alert('Seat $seat booked successfully'); window.location='index.php';</script>";
        } else {
            echo "<script>alert('Seat already booked'); window.location='index.php';</script>";
        }
    } else {
        echo "<script>alert('Invalid seat number'); window.location='index.php';</script>";
    }
}
?>