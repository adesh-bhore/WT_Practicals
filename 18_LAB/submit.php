<?php
$conn = new mysqli("localhost", "root", "", "complaint_db");

if ($conn->connect_error) {
    die("Connection failed");
}

$name = $_POST['name'];
$org = $_POST['organization'];
$comp = $_POST['complaint'];

$sql = "INSERT INTO complaints (name, organization, complaint)
        VALUES ('$name', '$org', '$comp')";

if ($conn->query($sql) === TRUE) {
    echo "Complaint Registered Successfully";
} else {
    echo "Error";
}

$conn->close();
?>