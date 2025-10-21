import * as readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

class TicTacToe {

    constructor() {
        this.player = 'X';
        // the board as an array of arrays:
        this.board = [
            [' ', ' ', ' '],
            [' ', ' ', ' '],
            [' ', ' ', ' ']
        ];
    }

// Ny och förbättrad makeAIMove
makeAIMove() {
    let row, column;

    do {
        row = Math.floor(Math.random() * 3);
        column = Math.floor(Math.random() * 3);
        
    } while (this.board[row][column] !== ' '); 

    this.play(row + 1, column + 1); 
}

    play(row, column) {


        if (this.board[row - 1][column - 1] !== ' ') {
            console.log("You can't place here. Try again")
            return;
        }

        this.board[row - 1][column - 1] = this.player

        if (this.player == 'O') {
            this.player = 'X'
        }
        else {
            this.player = 'O'
        }
        return this.board;
    }

    printBoard() {
        // En radbrytning för att göra det snyggt
        console.log('\n--- Spelplan ---');

        // Gå igenom varje rad och skriv ut elementen separerade med '|'
        this.board.forEach((row, index) => {
            console.log(` ${row.join(' | ')} `);

            // Lägg till linjer mellan raderna (utom sista)
            if (index < this.board.length - 1) {
                console.log('---|---|---');
            }
        });
        console.log('----------------');
        console.log(`\nNästa spelare: ${this.player}`);
    }

    checkWin() {
        for (let i = 0; i < 3; i++) {
            if (this.board[i][0] == this.board[i][1] 
                && this.board[i][1] == this.board[i][2]
                && this.board[i][2] !== ' ')
            {
                return this.board[i][0];
            }
            if (this.board[0][i] == this.board[1][i] 
                && this.board[1][i] == this.board[2][i]
                && this.board[2][i] !== ' ')
            {
                return this.board[0][i];
            }
        

        }
        if (this.board[0][0] == this.board[1][1] && 
            this.board[1][1] == this.board[2][2] &&
            this.board[2][2] !== ' '){
            return this.board[2][2];
        }
        if (this.board[0][2] == this.board[1][1] && 
            this.board[1][1] == this.board[2][0] &&
            this.board[2][0] !== ' '){
            return this.board[2][0];
        }

        const flatBoard = this.board.flat()
        if (!flatBoard.includes(' ')){
            return "draw"
        }
        return null;
    }
}

function handleAIMove() {
    // 1. AI gör sitt drag (byter spelare till 'X')
    game.makeAIMove(); 
    
    // 2. Skriv ut brädet för att visa AI:ns drag
    console.log('\nAI spelade:');
    game.printBoard(); 

    // 3. Kontrollera om AI vann
    const winner = game.checkWin();
    if (winner !== null) {
        // ... (Logik för vinnare/oavgjort)
        if (winner === 'draw') {
             console.log('Det blev oavgjort!');
        } else {
             console.log(`Vinnaren är: ${winner}`);
        }
        rl.close();
    } else {
        // 4. Om ingen vinnare, kalla på askForMove för att be den mänskliga spelaren om nästa drag
        askForMove();
    }
}


function askForMove() {

    if (game.player == "O"){
        handleAIMove();
    }

    rl.question('Ange drag (t.ex. "rad, kolumn"): ', (answer) => {
        console.log(`Du valde: ${answer}`);

        const [rowStr, colStr] = answer.split(',');

        const row = +rowStr;
        const column = +colStr;
    
        if (isNaN(row) || isNaN(column) ||
            row < 1 || row > 3 || column < 1 || column > 3) {
            console.log('Välj ett giltligt svar')
        }
        else {

            const result = game.play(row, column);
            if (result !== undefined) {
                console.log(game.printBoard())
            }
        }

        const winner = game.checkWin()
        if (winner !== null){
            console.log('The winner is: ' + winner)
            rl.close()
        }
        else {
        askForMove()
        }
    });
}

let game = new TicTacToe();

askForMove()



