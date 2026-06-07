let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector(".reset");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newBtn = document.querySelector("#new-btn");
let resetBtn = document.querySelector(".reset");

let turnO = true;
let moveCount = 0; // Tracks the number of clicks

const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.classList.add("color-o");
            turnO = false;
        } else {
            box.innerText = "X";
            box.classList.add("color-x");
            turnO = true;
        }
        box.disabled = true;

        moveCount++; // Increase the move counter on every click

        // Call the checkWinner function
        checkWinner(); 
    });
});

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("color-x", "color-o"); // Remove colors for a clean board
    }
};

const resetGame = () => {
    turnO = true;
    moveCount = 0; // Reset counter for the new game
    enableBoxes();
    msgContainer.classList.add("hide");
};

const showWinner = (winner) => {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const gameDraw = () => {
    msg.innerText = `Game ended in a Draw!`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkWinner = () => {
    // 1. Loop through all patterns to see if anyone won
    for (let pattern of winPatterns) {
        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 === pos2 && pos2 === pos3) {
                showWinner(pos1);
                return; // 🛑 EXIT the function immediately! Someone won.
            }
        }
    }

    // 2. If the code reaches this line, it means NO ONE won this turn.
    // So, we check if 9 moves have been made. If yes, it's a draw!
    if (moveCount === 9) {
        gameDraw();
    }
};

newBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);