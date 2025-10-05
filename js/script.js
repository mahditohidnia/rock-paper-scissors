const choices = ["rock", "paper", "scissors"];
let playerScore = 0;
let computerrScore = 0;

const checkWinner = (player, computer) => {
  if (player === computer) {
    return "draw";
  } else if (player === "rock") {
    return computer === "scissors" ? "player" : "computer";
  } else if (player === "paper") {
    return computer === "rock" ? "player" : "computer";
  } else {
    return computer === "paper" ? "player" : "computer";
  }
};

const showResult = (result) => {
  if (result === "player") {
    console.log("You Win.");
    playerScore++;
  } else if (result === "computer") {
    console.log("You lose!");
    computerrScore++;
  } else {
    console.log("It's a tie.");
  }
  console.log(`Your score:${playerScore}`);
  console.log(`Computer's score:${computerrScore}`);
  console.log("---------------------");
};

const play = () => {
  const playerChoice = prompt("Choose rock,paper,scissors");
  if (
    typeof playerChoice === "string" &&
    choices.indexOf(playerChoice?.toLowerCase()) !== -1
  ) {
    console.log(`You choose ${playerChoice}.`);
  } else {
    console.log("You cheated!");
    return;
  }
  const randomNumber = Math.floor(Math.random() * choices.length);
  const computerChoice = choices[randomNumber];
  console.log(`computer chooses ${computerChoice}.`);
  const gameResult = checkWinner(playerChoice, computerChoice);
  showResult(gameResult);
  play();
};

play();
