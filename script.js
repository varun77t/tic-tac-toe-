let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

// Scores
let scoreX = 0;
let scoreO = 0;
let scoreDraw = 0;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const board = document.getElementById('board');
const gameStatus = document.getElementById('gameStatus');
const currentPlayerDisplay = document.getElementById('currentPlayer');
const cells = document.querySelectorAll('.cell');

// Initialize game
cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

function handleCellClick(e) {
    const cell = e.target;
    const index = cell.getAttribute('data-index');

    // If cell is already played or game is over, do nothing
    if (gameBoard[index] !== '' || !gameActive) {
        return;
    }

    // Update board and cell
    gameBoard[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());

    // Check for win
    if (checkWin()) {
        gameStatus.textContent = `Player ${currentPlayer} wins!`;
        if (currentPlayer === 'X') {
            scoreX++;
            document.getElementById('scoreX').textContent = scoreX;
        } else {
            scoreO++;
            document.getElementById('scoreO').textContent = scoreO;
        }
        gameActive = false;
        return;
    }

    // Check for draw
    if (gameBoard.every(cell => cell !== '')) {
        gameStatus.textContent = "It's a draw!";
        scoreDraw++;
        document.getElementById('scoreDraw').textContent = scoreDraw;
        gameActive = false;
        return;
    }

    // Switch player
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    currentPlayerDisplay.textContent = currentPlayer;
    gameStatus.textContent = '';
}

function checkWin() {
    return winningConditions.some(condition => {
        const [a, b, c] = condition;
        return gameBoard[a] === currentPlayer &&
               gameBoard[b] === currentPlayer &&
               gameBoard[c] === currentPlayer;
    });
}

function resetGame() {
    currentPlayer = 'X';
    gameBoard = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    gameStatus.textContent = '';
    currentPlayerDisplay.textContent = 'X';

    cells.forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('x', 'o');
    });
}
