// 9x9 Sudoku çözümü üreten fonksiyon
function generateSudoku() {
    let board = createEmptyBoard();
    if (fillBoard(board)) {
        return board;
    }
    return null;
}

// Boş bir 9x9 tahta oluşturur
function createEmptyBoard() {
    let board = [];
    for (let i = 0; i < 9; i++) {
        board[i] = new Array(9).fill(0); // 0, boş alanları temsil eder
    }
    return board;
}

// Sudoku tahtasını doldurmak için geri izleme algoritması
function fillBoard(board) {
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            if (board[row][col] === 0) {
                let numbers = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]); // 1-9 arasında rastgele bir liste oluştur
                for (let num of numbers) {
                    if (isValid(board, row, col, num)) {
                        board[row][col] = num;
                        if (fillBoard(board)) {
                            return true;
                        }
                        board[row][col] = 0; // Backtrack, num geçerli değilse sıfırla
                    }
                }
                return false; // Burada geçerli bir numara bulamadık, geri dön
            }
        }
    }
    return true; // Tahta başarıyla dolduruldu
}

// Verilen sayının tahtada geçerli olup olmadığını kontrol eder
function isValid(board, row, col, num) {
    // Satırda num var mı?
    for (let i = 0; i < 9; i++) {
        if (board[row][i] === num) {
            return false;
        }
    }

    // Sütunda num var mı?
    for (let i = 0; i < 9; i++) {
        if (board[i][col] === num) {
            return false;
        }
    }

    // 3x3 kutuda num var mı?
    let startRow = Math.floor(row / 3) * 3;
    let startCol = Math.floor(col / 3) * 3;
    for (let i = startRow; i < startRow + 3; i++) {
        for (let j = startCol; j < startCol + 3; j++) {
            if (board[i][j] === num) {
                return false;
            }
        }
    }

    return true; // Num geçerli
}

// Diziyi karıştıran yardımcı fonksiyon
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; // swap
    }
    return array;
}

// Sudoku tahtasını konsola yazdır
function printBoard(board) {
    for (let row = 0; row < 9; row++) {
        console.log(board[row].join(' '));
    }
}

// Sudoku oluştur ve yazdır
let sudokuBoard = generateSudoku();
printBoard(sudokuBoard);

console.log(sudokuBoard);