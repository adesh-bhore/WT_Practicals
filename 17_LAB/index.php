<!DOCTYPE html>
<html>
<head>
    <title>Waste Collection</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h2>Report Waste</h2>

<form method="POST" action="submit.php">
    Location: <input type="text" name="location" required><br><br>
    
    Waste Type:
    <select name="waste_type">
        <option value="Plastic">Plastic</option>
        <option value="Paper">Paper</option>
    </select><br><br>

    <input type="submit" value="Submit">
</form>

</body>
</html>