// Game state
let currentPlayer = 1;
let player1Pos = 1;
let player2Pos = 1;
let gameOver = false;

// Snakes and Ladders mappings
const snakes = {
    16: 6,
    47: 26,
    49: 11,
    56: 53,
    62: 19,
    64: 60,
    87: 24,
    93: 73,
    95: 75,
    98: 78
};

const ladders = {
    1: 38,
    4: 14,
    9: 31,
    21: 42,
    28: 84,
    36: 44,
    51: 67,
    71: 91,
    80: 100
};

// Initialize game
function initGame() {
    createBoard();
    updateDisplay();
}

// Create the game board
function createBoard() {
    const board = document.getElementById('gameBoard');
    board.innerHTML = '';
    
    // Create cells from 100 to 1 (boustrophedon pattern)
    for (let row = 0; row < 10; row++) {
        const isEven = row % 2 === 0;
        const start = 100 - row * 10;
        
        for (let col = 0; col < 10; col++) {
            const cellNum = isEven ? start - col : start - 9 + col;
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.id = `cell-${cellNum}`;
            cell.textContent = cellNum;
            
            // Mark snakes and ladders
            if (snakes[cellNum]) {
                cell.classList.add('snake-start');
                cell.title = `Snake to ${snakes[cellNum]}`;
            } else if (ladders[cellNum]) {
                cell.classList.add('ladder-start');
                cell.title = `Ladder to ${ladders[cellNum]}`;
            }
            
            board.appendChild(cell);
        }
    }
    
    updatePlayerPositions();
}

// Update player positions on board
function updatePlayerPositions() {
    // Clear all player classes
    document.querySelectorAll('.cell').forEach(cell => {
        cell.classList.remove('player1', 'player2', 'both');
    });
    
    // Update player positions
    const cell1 = document.getElementById(`cell-${player1Pos}`);
    const cell2 = document.getElementById(`cell-${player2Pos}`);
    
    if (cell1 && cell2) {
        if (player1Pos === player2Pos) {
            cell1.classList.add('both');
        } else {
            if (cell1) cell1.classList.add('player1');
            if (cell2) cell2.classList.add('player2');
        }
    }
}

// Roll dice
function rollDice() {
    if (gameOver) return;
    
    const dice = document.getElementById('dice');
    const diceValue = document.getElementById('diceValue');
    const rollBtn = document.getElementById('rollBtn');
    
    // Disable button during roll
    rollBtn.disabled = true;
    
    // Animate dice
    dice.style.animation = 'none';
    setTimeout(() => {
        dice.style.animation = 'roll 0.5s ease-in-out';
    }, 10);
    
    // Generate random number
    setTimeout(() => {
        const value = Math.floor(Math.random() * 6) + 1;
        diceValue.textContent = `You rolled: ${value}`;
        
        // Move player
        movePlayer(value);
        
        // Re-enable button
        rollBtn.disabled = false;
    }, 500);
}

// Move player
function movePlayer(steps) {
    let newPos;
    
    if (currentPlayer === 1) {
        newPos = Math.min(player1Pos + steps, 100);
        player1Pos = newPos;
    } else {
        newPos = Math.min(player2Pos + steps, 100);
        player2Pos = newPos;
    }
    
    // Check for snakes or ladders
    setTimeout(() => {
        checkSnakesAndLadders();
    }, 300);
    
    updateDisplay();
    
    // Check for win
    if (newPos === 100) {
        setTimeout(() => {
            endGame();
        }, 500);
    } else {
        // Switch player after a short delay
        setTimeout(() => {
            switchPlayer();
        }, 1000);
    }
}

// Check for snakes and ladders
function checkSnakesAndLadders() {
    let moved = false;
    let message = '';
    
    if (currentPlayer === 1) {
        if (snakes[player1Pos]) {
            player1Pos = snakes[player1Pos];
            moved = true;
            message = `🐍 Snake! Player 1 slides down to ${player1Pos}`;
        } else if (ladders[player1Pos]) {
            player1Pos = ladders[player1Pos];
            moved = true;
            message = `🪜 Ladder! Player 1 climbs up to ${player1Pos}`;
        }
    } else {
        if (snakes[player2Pos]) {
            player2Pos = snakes[player2Pos];
            moved = true;
            message = `🐍 Snake! Player 2 slides down to ${player2Pos}`;
        } else if (ladders[player2Pos]) {
            player2Pos = ladders[player2Pos];
            moved = true;
            message = `🪜 Ladder! Player 2 climbs up to ${player2Pos}`;
        }
    }
    
    if (moved) {
        const status = document.getElementById('status');
        status.textContent = message;
        updateDisplay();
        
        // Check for win after ladder/snake
        if ((currentPlayer === 1 && player1Pos === 100) || 
            (currentPlayer === 2 && player2Pos === 100)) {
            setTimeout(() => {
                endGame();
            }, 500);
        }
    }
}

// Switch player
function switchPlayer() {
    if (gameOver) return;
    
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateDisplay();
}

// Update display
function updateDisplay() {
    // Update player positions
    document.getElementById('pos1').textContent = player1Pos;
    document.getElementById('pos2').textContent = player2Pos;
    
    // Update active player
    const player1 = document.getElementById('player1');
    const player2 = document.getElementById('player2');
    
    if (currentPlayer === 1) {
        player1.classList.add('active');
        player2.classList.remove('active');
    } else {
        player2.classList.add('active');
        player1.classList.remove('active');
    }
    
    // Update status
    if (!gameOver) {
        const status = document.getElementById('status');
        status.textContent = `Player ${currentPlayer}'s turn`;
        status.classList.remove('winner');
    }
    
    // Update board
    updatePlayerPositions();
}

// End game
function endGame() {
    gameOver = true;
    const status = document.getElementById('status');
    status.textContent = `🎉 Player ${currentPlayer} Wins! 🎉`;
    status.classList.add('winner');
}

// Reset game
function resetGame() {
    currentPlayer = 1;
    player1Pos = 1;
    player2Pos = 1;
    gameOver = false;
    
    document.getElementById('diceValue').textContent = '';
    document.getElementById('status').classList.remove('winner');
    
    initGame();
}

// Event listeners
document.getElementById('rollBtn').addEventListener('click', rollDice);
document.getElementById('resetBtn').addEventListener('click', resetGame);

// Initialize game on load
initGame();

