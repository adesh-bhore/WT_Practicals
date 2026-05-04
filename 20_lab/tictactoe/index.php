<?php
session_start();

// Initialize board
if (!isset($_SESSION['board'])) {
    $_SESSION['board'] = array_fill(0, 9, "");
    $_SESSION['player'] = "X";
}

$board = $_SESSION['board'];
$player = $_SESSION['player'];

// Handle move
if (isset($_GET['cell'])) {
    $cell = $_GET['cell'];

    if ($board[$cell] == "") {
        $board[$cell] = $player;
        $_SESSION['board'] = $board;

        // Switch player
        $_SESSION['player'] = ($player == "X") ? "O" : "X";
    }
}

// Check winner
function checkWinner($b) {
    $wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    foreach ($wins as $w) {
        if ($b[$w[0]] != "" && $b[$w[0]] == $b[$w[1]] && $b[$w[1]] == $b[$w[2]]) {
            return $b[$w[0]];
        }
    }
    return "";
}

$winner = checkWinner($board);

// Reset game
if (isset($_GET['reset'])) {
    session_destroy();
    header("Location: index.php");
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Tic Tac Toe</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<h2>🎮 Tic-Tac-Toe Game</h2>

<?php if ($winner != ""): ?>
    <h3>Winner: <?php echo $winner; ?> 🎉</h3>
<?php else: ?>
    <h3>Current Player: <?php echo $_SESSION['player']; ?></h3>
<?php endif; ?>

<div class="board">
    <?php
    for ($i = 0; $i < 9; $i++) {
        echo "<a href='?cell=$i' class='cell'>{$board[$i]}</a>";
    }
    ?>
</div>

<br>
<a href="?reset=true"><button>Reset Game</button></a>

</body>
</html>