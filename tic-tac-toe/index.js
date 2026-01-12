window.addEventListener("DOMContentLoaded", () => {

    // Tableau représentant la grille
    let board = ["", "", "", "", "", "", "", "", ""];

    let player = "X";
    let computer = "O";
    let gameOver = false;

    // Sélection des cases
    let boxes = document.querySelectorAll("#game-board > div");
    let resetButton = document.querySelector("#reset");

    // Combinaisons gagnantes
    let winCombos = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    // Vérifier la victoire
    function checkWin(symbol) {
        for (let i = 0; i < winCombos.length; i++) {
            let combo = winCombos[i];
            if (
                board[combo[0]] === symbol &&
                board[combo[1]] === symbol &&
                board[combo[2]] === symbol
            ) {
                return true;
            }
        }
        return false;
    }

    // Vérifier égalité
    function checkDraw() {
        for (let i = 0; i < board.length; i++) {
            if (board[i] === "") {
                return false;
            }
        }
        return true;
    }

    // Tour de l'ordinateur
    function computerPlay() {
        if (gameOver) return;

        let emptyIndexes = [];

        for (let i = 0; i < board.length; i++) {
            if (board[i] === "") {
                emptyIndexes.push(i);
            }
        }

        let randomIndex = emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)];

        board[randomIndex] = computer;
        boxes[randomIndex].textContent = computer;

        if (checkWin(computer)) {
            window.alert("Défaite 😢 L'ordinateur a gagné.");
            gameOver = true;
        } else if (checkDraw()) {
            window.alert("Égalité !");
            gameOver = true;
        }
    }

    // Clic joueur
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].addEventListener("click", () => {

            if (board[i] !== "" || gameOver) return;

            board[i] = player;
            boxes[i].textContent = player;

            if (checkWin(player)) {
                window.alert("Victoire 🎉 Bravo !");
                gameOver = true;
                return;
            }

            if (checkDraw()) {
                window.alert("Égalité !");
                gameOver = true;
                return;
            }

            computerPlay();
        });
    }

    // Réinitialisation
    resetButton.addEventListener("click", () => {
        board = ["", "", "", "", "", "", "", "", ""];
        gameOver = false;

        for (let i = 0; i < boxes.length; i++) {
            boxes[i].textContent = "";
        }
    });
});

