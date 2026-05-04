<?php
require_once "config.php";

$rows = $pdo->query("
    SELECT a.attendance_date, s.roll_no, s.name, a.status
    FROM attendance a
    JOIN students s ON a.student_id = s.id
    ORDER BY a.attendance_date DESC, s.roll_no
")->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Attendance Records</title>
    <style>
        body { font-family: Arial, sans-serif; background: #f4f7fb; }
        .box {
            max-width: 900px;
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
        th { background: #343a40; color: white; }
        .present { color: green; font-weight: bold; }
        .absent { color: red; font-weight: bold; }
        .link {
            display: inline-block;
            margin-top: 15px;
            padding: 10px 16px;
            border-radius: 8px;
            background: #007bff;
            color: white;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="box">
        <h2>Attendance Records</h2>
        <table>
            <tr>
                <th>Date</th>
                <th>Roll No</th>
                <th>Name</th>
                <th>Status</th>
            </tr>
            <?php foreach ($rows as $row): ?>
                <tr>
                    <td><?php echo htmlspecialchars($row["attendance_date"]); ?></td>
                    <td><?php echo htmlspecialchars($row["roll_no"]); ?></td>
                    <td><?php echo htmlspecialchars($row["name"]); ?></td>
                    <td class="<?php echo strtolower($row["status"]); ?>">
                        <?php echo htmlspecialchars($row["status"]); ?>
                    </td>
                </tr>
            <?php endforeach; ?>
        </table>
        <a class="link" href="index.php">Home</a>
    </div>
</body>
</html>
