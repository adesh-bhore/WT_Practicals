<?php
session_start();

// Create seats if not exists
if (!isset($_SESSION['seats'])) {
    for ($i = 1; $i <= 20; $i++) {
        $_SESSION['seats'][$i] = "Available";
    }
}

$seats = $_SESSION['seats'];
?>

<!DOCTYPE html>
<html>
<head>
    <title>Airplane Seat Booking</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h2>Airplane Seat Booking System</h2>

<div class="container">

    <!-- Seat Display -->
    <div class="seats">
        <?php
        foreach ($seats as $seat => $status) {
            $class = ($status == "Booked") ? "booked" : "available";
            echo "<div class='seat $class'>Seat $seat<br>$status</div>";
        }
        ?>
    </div>

    <!-- Booking Form -->
    <form action="book.php" method="post">
        <h3>Book a Seat</h3>
        <input type="number" name="seat" placeholder="Enter seat number (1-20)" required>
        <button type="submit">Book Seat</button>
    </form>

</div>

</body>
</html>