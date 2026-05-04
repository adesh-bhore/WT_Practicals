<?php
require_once "config.php";

$message = "";
$students = $pdo->query("SELECT id, roll_no, name FROM students ORDER BY roll_no")->fetchAll(PDO::FETCH_ASSOC);

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $attendance_date = $_POST["attendance_date"] ?? date("Y-m-d");
    $present_ids = $_POST["present"] ?? [];

    $pdo->prepare("DELETE FROM attendance WHERE attendance_date = ?")->execute([$attendance_date]);

    $insert = $pdo->prepare("INSERT INTO attendance (student_id, attendance_date, status) VALUES (?, ?, ?)");

    foreach ($students as $student) {
        $status = in_array($student["id"], $present_ids) ? "Present" : "Absent";
        $insert->execute([$student["id"], $attendance_date, $status]);
    }

    $message = "Attendance saved successfully.";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Take Attendance</title>
    <style>
        body { font-family: Arial, sans-serif; background: #f4f7fb; }
        .box {
            max-width: 800px;
            margin: 40px auto;
            background: #fff;
            padding: 25px;
            border-radius: 12px;
            box-shadow: 0 8px 24px rgba(0,0,0,0.08);
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: center;
        }
        th { background: #007bff; color: white; }
        input[type="date"] {
            padding: 8px;
            border: 1px solid #ccc;
            border-radius: 8px;
        }
        button, .link {
            display: inline-block;
            margin-top: 15px;
            padding: 10px 16px;
            border: none;
            border-radius: 8px;
            background: #28a745;
            color: white;
            text-decoration: none;
            cursor: pointer;
        }
        .link { background: #007bff; margin-left: 10px; }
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
        <h2>Take Attendance</h2>
        <form method="post">
            <label>Attendance Date:</label>
            <input type="date" name="attendance_date" value="<?php echo date('Y-m-d'); ?>" required>

            <table>
                <tr>
                    <th>Present</th>
                    <th>Roll No</th>
                    <th>Name</th>
                </tr>
                <?php foreach ($students as $student): ?>
                    <tr>
                        <td>
                            <input type="checkbox" name="present[]" value="<?php echo $student['id']; ?>">
                        </td>
                        <td><?php echo htmlspecialchars($student['roll_no']); ?></td>
                        <td><?php echo htmlspecialchars($student['name']); ?></td>
                    </tr>
                <?php endforeach; ?>
            </table>

            <button type="submit">Save Attendance</button>
            <a class="link" href="index.php">Home</a>
        </form>

        <?php if ($message): ?>
            <div class="message"><?php echo htmlspecialchars($message); ?></div>
        <?php endif; ?>
    </div>
</body>
</html>
