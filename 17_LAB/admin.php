<?php
$conn = new mysqli("localhost", "root", "", "waste_db");


if (isset($_GET['id'])) {
    $id = $_GET['id'];
    $conn->query("UPDATE waste_requests SET status='Collected' WHERE id=$id");
}


$result = $conn->query("SELECT * FROM waste_requests");

echo "<h2>Waste Requests</h2>";

while ($row = $result->fetch_assoc()) {
    echo "Location: " . $row['location'] . 
         " | Type: " . $row['waste_type'] . 
         " | Status: " . $row['status'] . " ";

    
    if ($row['status'] == 'Pending') {
        echo "<a href='admin.php?id=".$row['id']."'>Mark as Collected</a>";
    }

    echo "<br><br>";
}

$conn->close();
?>