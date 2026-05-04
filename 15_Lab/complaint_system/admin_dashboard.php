<?php include 'db.php'; ?>

<link rel="stylesheet" href="style.css">

<div class="container" style="width:600px;">
<h2>All Complaints</h2>

<table border="1" width="100%">
<tr>
    <th>ID</th>
    <th>Student</th>
    <th>Complaint</th>
    <th>Date</th>
</tr>

<?php
$result = $conn->query("SELECT * FROM complaints");

while ($row = $result->fetch_assoc()) {
    echo "<tr>
        <td>{$row['id']}</td>
        <td>{$row['student_name']}</td>
        <td>{$row['complaint']}</td>
        <td>{$row['date']}</td>
    </tr>";
}
?>

</table>
</div>