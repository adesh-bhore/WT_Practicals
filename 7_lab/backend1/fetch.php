<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "root", "student_db");

if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(array("error" => "Database connection failed"));
    exit;
}

$result = $conn->query("SELECT * FROM results");

$data = array();

while ($row = $result->fetch_assoc()) {
    $data[] = $row;
}

echo json_encode($data);
?>
