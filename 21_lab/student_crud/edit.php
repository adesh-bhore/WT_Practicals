<?php
include("config.php");

$id = $_GET['id'];
$result = mysqli_query($conn, "SELECT * FROM students WHERE id=$id");
$row = mysqli_fetch_assoc($result);
?>

<!DOCTYPE html>
<html>
<head>
    <title>Edit Student</title>
</head>
<body>

<h2>Edit Student</h2>

<form method="POST">
    Name: <input type="text" name="name" value="<?= $row['name'] ?>"><br><br>
    Email: <input type="text" name="email" value="<?= $row['email'] ?>"><br><br>
    Course: <input type="text" name="course" value="<?= $row['course'] ?>"><br><br>
    <input type="submit" name="update" value="Update">
</form>

<?php
if(isset($_POST['update'])) {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $course = $_POST['course'];

    mysqli_query($conn, "UPDATE students 
        SET name='$name', email='$email', course='$course' 
        WHERE id=$id");

    header("Location: index.php");
}
?>

</body>
</html>