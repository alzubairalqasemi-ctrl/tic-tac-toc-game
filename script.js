document.addEventListener('DOMContentLoaded', () => {
    // عناصر DOM
    const board = document.getElementById('board');
    const cells = document.querySelectorAll('.cell');
    const currentPlayerElement = document.getElementById('current-player');
    const scoreXElement = document.getElementById('score-x');
    const scoreOElement = document.getElementById('score-o');
    const resetBtn = document.getElementById('reset-btn');
    const newGameBtn = document.getElementById('new-game-btn');
    const messageElement = document.getElementById('message');
    
    // حالة اللعبة
    let currentPlayer = 'X';
    let gameState = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;
    let scoreX = 0;
    let scoreO = 0;
    
    // أنماط الفوز
    const winningConditions = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // صفوف
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // أعمدة
        [0, 4, 8], [2, 4, 6]             // أقطار
    ];
    
    // رسائل اللعبة
    const winMessage = () => `فاز اللاعب ${currentPlayer}!`;
    const drawMessage = () => `تعادل!`;
    const currentPlayerTurn = () => `دور: ${currentPlayer}`;
    
    // تهيئة اللعبة
    function initGame() {
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'winning-cell');
        });
        
        gameState = ['', '', '', '', '', '', '', '', ''];
        gameActive = true;
        messageElement.textContent = currentPlayerTurn();
        currentPlayerElement.textContent = currentPlayer;
    }
    
    // التعامل مع نقرات الخلايا
    function handleCellClick(clickedCellEvent) {
        const clickedCell = clickedCellEvent.target;
        const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));
        
        // التحقق مما إذا كانت الخلية محجوزة أو اللعبة غير نشطة
        if (gameState[clickedCellIndex] !== '' || !gameActive) {
            return;
        }
        
        // تحديث حالة اللعبة والخلايا
        gameState[clickedCellIndex] = currentPlayer;
        clickedCell.textContent = currentPlayer;
        clickedCell.classList.add(currentPlayer.toLowerCase());
        
        // التحقق من الفوز أو التعادل
        checkResult();
    }
    
    // التحقق من نتيجة اللعبة
    function checkResult() {
        let roundWon = false;
        let winningCombo = [];
        
        // التحقق من أنماط الفوز
        for (let i = 0; i < winningConditions.length; i++) {
            const [a, b, c] = winningConditions[i];
            if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
                roundWon = true;
                winningCombo = [a, b, c];
                break;
            }
        }
        
        if (roundWon) {
            // إظهار خلايا الفوز
            winningCombo.forEach(index => {
                cells[index].classList.add('winning-cell');
            });
            
            messageElement.textContent = winMessage();
            gameActive = false;
            
            // تحديث النتيجة
            if (currentPlayer === 'X') {
                scoreX++;
                scoreXElement.textContent = scoreX;
            } else {
                scoreO++;
                scoreOElement.textContent = scoreO;
            }
            
            return;
        }
        
        // التحقق من التعادل
        const roundDraw = !gameState.includes('');
        if (roundDraw) {
            messageElement.textContent = drawMessage();
            gameActive = false;
            return;
        }
        
        // تغيير اللاعب
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        currentPlayerElement.textContent = currentPlayer;
        messageElement.textContent = currentPlayerTurn();
    }
    
    // إعادة تعيين اللعبة
    function resetGame() {
        initGame();
    }
    
    // بدء لعبة جديدة (إعادة تعيين النتيجة)
    function newGame() {
        scoreX = 0;
        scoreO = 0;
        scoreXElement.textContent = scoreX;
        scoreOElement.textContent = scoreO;
        resetGame();
    }
    
    // إضافة مستمعي الأحداث
    cells.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });
    
    resetBtn.addEventListener('click', resetGame);
    newGameBtn.addEventListener('click', newGame);
    
    // تهيئة اللعبة عند التحميل
    initGame();
});