<?php
$conn = new mysqli("localhost", "root", "", "complaint_db");


if (isset($_GET['id'])) {
    $id = $_GET['id'];
    $conn->query("UPDATE complaints SET status='Resolved' WHERE id=$id");
}


$result = $conn->query("SELECT * FROM complaints");

echo "<h2>Complaints List</h2>";

while ($row = $result->fetch_assoc()) {
    echo "Name: " . $row['name'] . 
         " | Org: " . $row['organization'] . 
         " | Complaint: " . $row['complaint'] . 
         " | Status: " . $row['status'] . " ";

   
    if ($row['status'] == 'Pending') {
        echo "<a href='admin.php?id=".$row['id']."'>Mark as Resolved</a>";
    }

    echo "<br><br>";
}

$conn->close();
?>