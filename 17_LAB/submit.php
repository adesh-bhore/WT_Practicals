<?php
$conn = new mysqli("localhost", "root", "", "waste_db");

if ($conn->connect_error) {
    die("Connection failed");
}

$location = $_POST['location'];
$type = $_POST['waste_type'];

$sql = "INSERT INTO waste_requests (location, waste_type) 
        VALUES ('$location', '$type')";

if ($conn->query($sql) === TRUE) {
    echo "Request Submitted Successfully";
} else {
    echo "Error";
}

$conn->close();
?>