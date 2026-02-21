let music = new Audio("music.mp3");
let audioturn = new Audio("ting.mp3");
let gameover = new Audio("gameOver.mp3");

let turn = "X";
let isGameOver = false;


// ================= CHANGE TURN =================
const changeTurn = () => {
    return turn === "X" ? "0" : "X";
};


// ================= CHECK WIN =================
const checkWin = () => {

    let boxtext = document.getElementsByClassName("boxtext");

 let wins = [
    [0, 1, 2, 0, 5, 0, 30],
    [3, 4, 5, 0, 15, 0, 30],
    [6, 7, 8, 0, 25, 0, 30],

    [0, 3, 6, 5, 0, 90, 30],
    [1, 4, 7, 15, 0, 90, 30],
    [2, 5, 8, 25, 0, 90, 30],

    // ⭐ DIAGONALS FIXED FOR YOUR GRID
    [0, 4, 8, 1.5, 15, 45, 42],
    [2, 4, 6, 8.5, 15, 135, 42],
];

    wins.forEach(e => {

        if (
            boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[2]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[0]].innerText !== ""
        ) {

            document.querySelector(".info").innerText =
                boxtext[e[0]].innerText + " Won";

            isGameOver = true;
            gameover.play();

            document.querySelector(".gif").style.width = "200px";

            // ⭐ ADD LINE CODE HERE
     let line = document.querySelector(".line");
let grid = document.querySelector(".grid");
let boxes = document.getElementsByClassName("box");

let rect1 = boxes[e[0]].getBoundingClientRect();
let rect2 = boxes[e[2]].getBoundingClientRect();
let gridRect = grid.getBoundingClientRect();

// centers of first and last box
let x1 = rect1.left + rect1.width / 2 - gridRect.left;
let y1 = rect1.top + rect1.height / 2 - gridRect.top;

let x2 = rect2.left + rect2.width / 2 - gridRect.left;
let y2 = rect2.top + rect2.height / 2 - gridRect.top;

// length + angle
let length = Math.hypot(x2 - x1, y2 - y1);
let angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

line.style.width = length + "px";
line.style.transform =
    `translate(${x1}px, ${y1}px) rotate(${angle}deg)`;

        }

    });
};

// ================= DRAW CHECK =================
const checkDraw = () => {

    let boxtexts = document.querySelectorAll(".boxtext");
    let filled = 0;

    boxtexts.forEach(element => {
        if (element.innerText !== "") {
            filled++;
        }
    });

    if (filled === 9 && !isGameOver) {
        document.querySelector(".info").innerText = "It's a Draw!";
        isGameOver = true;
        gameover.play();
    }
};


// ================= GAME LOGIC =================
let boxes = document.getElementsByClassName("box");

Array.from(boxes).forEach(element => {

    let boxtext = element.querySelector(".boxtext");

    element.addEventListener("click", () => {

        if (boxtext.innerText === "" && !isGameOver) {

            boxtext.innerText = turn;
            turn = changeTurn();

            audioturn.play();

            checkWin();
            checkDraw();

            if (!isGameOver) {
                document.querySelector(".info").innerText =
                    "TURN FOR: " + turn;
            }
        }

    });

});


// ================= RESET BUTTON =================
document.getElementById("reset").addEventListener("click", () => {

    let boxtexts = document.querySelectorAll(".boxtext");

    boxtexts.forEach(element => {
        element.innerText = "";
    });

    turn = "X";
    isGameOver = false;
document.querySelector(".line").style.width = "0";
    document.querySelector(".info").innerText = "TURN FOR: X";

    document.querySelector(".gif").style.width = "0";

    document.querySelector(".line").style.width = "0";
});
