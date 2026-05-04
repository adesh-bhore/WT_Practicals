<?php
// Function to validate email
function validateEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Get data from GET request
$name = $_GET['name'] ?? '';
$email = $_GET['email'] ?? '';

// Validate email if provided
$emailValid = empty($email) ? null : validateEmail($email);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GET Method Result</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header class="header">
        <h1>GET METHOD PROCESSING</h1>
    </header>

    <div class="container">
        <div class="card full-width">
            <div class="card-header">
                <h2>RECEIVED DATA VIA GET</h2>
            </div>
            <div class="card-body">
                <div class="badge-container">
                    <span class="badge badge-yellow">URL PARAMETERS</span>
                    <?php if ($emailValid === true): ?>
                        <span class="badge badge-pink">VALID EMAIL</span>
                    <?php elseif ($emailValid === false): ?>
                        <span class="badge badge-pink">INVALID EMAIL</span>
                    <?php endif; ?>
                </div>
                
                <div class="info-section">
                    <h3>Submitted Data:</h3>
                    <ul>
                        <li><strong>Name:</strong> <?php echo htmlspecialchars($name ?: 'Not provided'); ?></li>
                        <li><strong>Email:</strong> <?php echo htmlspecialchars($email ?: 'Not provided'); ?></li>
                        <?php if ($emailValid !== null): ?>
                            <li><strong>Email Validation:</strong> 
                                <span style="color: <?php echo $emailValid ? 'green' : '#e75480'; ?>">
                                    <?php echo $emailValid ? 'Valid format' : 'Invalid format'; ?>
                                </span>
                            </li>
                        <?php endif; ?>
                    </ul>
                </div>

                <div class="info-section">
                    <h3>URL Query String:</h3>
                    <ul>
                        <li><strong>Full URL:</strong> <?php echo htmlspecialchars($_SERVER['REQUEST_URI']); ?></li>
                        <li><strong>Query String:</strong> <?php echo htmlspecialchars($_SERVER['QUERY_STRING'] ?: 'Empty'); ?></li>
                    </ul>
                </div>

                <div class="info-section">
                    <h3>GET Method Characteristics:</h3>
                    <ul>
                        <li>Data is visible in the URL</li>
                        <li>Can be bookmarked and shared</li>
                        <li>Limited data size (URL length restrictions)</li>
                        <li>Not suitable for sensitive information</li>
                        <li>Cached by browsers</li>
                    </ul>
                </div>

                <br>
                <a href="index.html" class="btn">Go Back</a>
            </div>
        </div>
    </div>
</body>
</html>
