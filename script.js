let playerOne = prompt("Player One, please enter your name:");
let playerTwo = prompt("Player Two, please enter your name:");

const players = [
  { name: playerOne, symbol: "X" },
  { name: playerTwo, symbol: "O" },
];

let currentPlayerIndex = 0;

document.querySelector("#playerOne").textContent = players[0].name;
document.querySelector("#playerTwo").textContent = players[1].name;

let player_box = document.querySelectorAll(".play-box");

play_box[0].addEventListener("click", function () {
  play_box[0].textContent = players[currentPlayerIndex].symbol;

  if (currentPlayerIndex === 0) {
    currentPlayerIndex = 1;
  } else {
    currentPlayerIndex = 0;
  }
});
