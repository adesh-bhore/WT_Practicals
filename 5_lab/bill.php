<!DOCTYPE html>
<html>
<head>
    <title>Electricity Bill Calculator</title>

    <style>
        body {
            font-family: 'Segoe UI', sans-serif;
            background: linear-gradient(135deg, #667eea, #764ba2);
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            margin: 0;
        }

        .card {
            background: white;
            padding: 30px;
            border-radius: 18px;
            width: 360px;
            text-align: center;
            box-shadow: 0 15px 40px rgba(0,0,0,0.2);
            animation: fadeIn 0.6s ease;
        }

        @keyframes fadeIn {
            from {opacity: 0; transform: translateY(20px);}
            to {opacity: 1; transform: translateY(0);}
        }

        h2 {
            margin-bottom: 15px;
            color: #333;
        }

        input {
            width: 90%;
            padding: 12px;
            margin: 12px 0;
            border-radius: 8px;
            border: 1px solid #ccc;
            font-size: 16px;
        }

        input:focus {
            border-color: #667eea;
            outline: none;
        }

        button {
            width: 95%;
            padding: 12px;
            background: #667eea;
            border: none;
            color: white;
            font-size: 16px;
            border-radius: 8px;
            cursor: pointer;
            transition: 0.3s;
        }

        button:hover {
            background: #5a67d8;
        }

        .result {
            margin-top: 20px;
            font-size: 20px;
            font-weight: bold;
            color: #222;
        }

        .breakdown {
            text-align: left;
            margin-top: 15px;
            font-size: 14px;
            background: #f7f9ff;
            padding: 10px;
            border-radius: 8px;
        }

        .breakdown p {
            margin: 5px 0;
        }

        .footer {
            font-size: 12px;
            color: gray;
            margin-top: 10px;
        }

    </style>
</head>

<body>

<div class="card">
    <h2>⚡ Electricity Bill</h2>

    <form method="post">
        <input type="number" name="units" placeholder="Enter Units" required>
        <button type="submit">Calculate Bill</button>
    </form>

<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $units = $_POST['units'];
    $bill = 0;

    $b1 = $b2 = $b3 = $b4 = 0;

    if ($units <= 50) {
        $b1 = $units * 3.50;
        $bill = $b1;
    }
    elseif ($units <= 150) {
        $b1 = 50 * 3.50;
        $b2 = ($units - 50) * 4.00;
        $bill = $b1 + $b2;
    }
    elseif ($units <= 250) {
        $b1 = 50 * 3.50;
        $b2 = 100 * 4.00;
        $b3 = ($units - 150) * 5.20;
        $bill = $b1 + $b2 + $b3;
    }
    else {
        $b1 = 50 * 3.50;
        $b2 = 100 * 4.00;
        $b3 = 100 * 5.20;
        $b4 = ($units - 250) * 6.50;
        $bill = $b1 + $b2 + $b3 + $b4;
    }

    echo "<div class='result'>₹ " . $bill . "</div>";

    echo "<div class='breakdown'>
            <strong>Bill Breakdown:</strong>
            <p>0-50 units: ₹ $b1</p>
            <p>51-150 units: ₹ $b2</p>
            <p>151-250 units: ₹ $b3</p>
            <p>Above 250: ₹ $b4</p>
          </div>";
}
?>

<div class="footer">
    Rates: ₹3.5 | ₹4 | ₹5.2 | ₹6.5
</div>

</div>

</body>
</html>