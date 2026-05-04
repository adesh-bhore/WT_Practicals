<?php include 'db.php'; ?>

<link rel="stylesheet" href="style.css">

<div class="container">
<h2>Submit Complaint</h2>

<form method="POST">
    <textarea name="complaint" placeholder="Write your complaint..." required></textarea>
    <button type="submit" name="submit">Submit</button>
</form>

<?php
if (isset($_POST['submit'])) {
    $user = $_GET['user'];
    $complaint = $_POST['complaint'];

    $conn->query("INSERT INTO complaints (student_name, complaint) VALUES ('$user', '$complaint')");
    echo "Complaint Submitted!";
}
?>
</div>