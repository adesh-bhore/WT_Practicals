<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Attendance System</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background: #f4f7fb;
            margin: 0;
            padding: 0;
        }
        .container {
            max-width: 800px;
            margin: 60px auto;
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.08);
            text-align: center;
        }
        h1 { color: #222; }
        .btn {
            display: inline-block;
            margin: 10px;
            padding: 12px 20px;
            text-decoration: none;
            color: white;
            border-radius: 8px;
            background: #007bff;
        }
        .btn.green { background: #28a745; }
        .btn.dark { background: #343a40; }
        p { color: #555; line-height: 1.6; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Student Attendance System</h1>
        <p>
            Simple PHP and MySQL project for student registration and teacher attendance marking.
        </p>
        <a class="btn" href="register.php">Student Registration</a>
        <a class="btn green" href="attendance.php">Take Attendance</a>
        <a class="btn dark" href="view.php">View Records</a>
    </div>
</body>
</html>
