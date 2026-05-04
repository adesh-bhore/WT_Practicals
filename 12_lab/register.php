<?php
require_once "config.php";

$message = "";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $roll_no = trim($_POST["roll_no"] ?? "");
    $name = trim($_POST["name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $password = $_POST["password"] ?? "";

    if ($roll_no && $name && $email && $password) {
        $check = $pdo->prepare("SELECT id FROM students WHERE roll_no = ? OR email = ?");
        $check->execute([$roll_no, $email]);

        if ($check->fetch()) {
            $message = "Roll number or email already exists.";
        } else {
            $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
            $stmt = $pdo->prepare("INSERT INTO students (roll_no, name, email, password) VALUES (?, ?, ?, ?)");
            $stmt->execute([$roll_no, $name, $email, $hashedPassword]);
            $message = "Student registered successfully.";
        }
    } else {
        $message = "Please fill all fields.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Student Registration</title>
    <style>
        body { font-family: Arial, sans-serif; background: #f4f7fb; }
        .box {
            max-width: 500px;
            margin: 50px auto;
            background: #fff;
            padding: 25px;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        }
        h2 { text-align: center; margin-bottom: 20px; }
        label { display: block; margin-top: 12px; font-weight: bold; }
        input {
            width: 100%;
            padding: 10px;
            margin-top: 6px;
            border: 1px solid #ccc;
            border-radius: 8px;
            box-sizing: border-box;
        }
        button, .link {
            display: inline-block;
            margin-top: 18px;
            padding: 10px 16px;
            border: none;
            border-radius: 8px;
            background: #007bff;
            color: white;
            text-decoration: none;
            cursor: pointer;
        }
        .message {
            margin-top: 15px;
            padding: 10px;
            background: #eef6ff;
            border-left: 4px solid #007bff;
        }
    </style>
</head>
<body>
    <div class="box">
        <h2>Student Registration</h2>
        <form method="post">
            <label>Roll No</label>
            <input type="text" name="roll_no" required>

            <label>Name</label>
            <input type="text" name="name" required>

            <label>Email</label>
            <input type="email" name="email" required>

            <label>Password</label>
            <input type="password" name="password" required>

            <button type="submit">Register</button>
            <a class="link" href="index.php">Home</a>
        </form>
        <?php if ($message): ?>
            <div class="message"><?php echo htmlspecialchars($message); ?></div>
        <?php endif; ?>
    </div>
</body>
</html>
