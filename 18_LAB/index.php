<!DOCTYPE html>
<html>
<head>
    <title>Complaint System</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h2>Register Complaint</h2>

<form method="POST" action="submit.php">
    Name: <input type="text" name="name" required><br><br>

    Organization:
    <select name="organization">
        <option value="PMC">PMC</option>
        <option value="PMT">PMT</option>
        <option value="Other">Other</option>
    </select><br><br>

    Complaint:<br>
    <textarea name="complaint" required></textarea><br><br>

    <input type="submit" value="Submit">
</form>

</body>
</html>