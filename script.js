// Select buttons
const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");

// Select display elements
const roundResult = document.getElementById("round-result");
const scoreDisplay = document.getElementById("score");
const gameWinner = document.getElementById("game-winner");

// Track scores
let playerScore = 0;
let computerScore = 0;

// Play one round
function playRound(playerSelection) {
  const computerSelection = getComputerChoice();
  let result = "";

  if (playerSelection === computerSelection) {
    result = `It's a draw! You both chose ${playerSelection}.`;
  } else if (
    (playerSelection === "rock" && computerSelection === "scissors") ||
    (playerSelection === "paper" && computerSelection === "rock") ||
    (playerSelection === "scissors" && computerSelection === "paper")
  ) {
    playerScore++;
    result = `You win! ${playerSelection} beats ${computerSelection}.`;
  } else {
    computerScore++;
    result = `You lose! ${computerSelection} beats ${playerSelection}.`;
  }

  // Update the UI
  roundResult.textContent = result;
  scoreDisplay.textContent = `Player: ${playerScore} | Computer: ${computerScore}`;

  // Check for winner
  if (playerScore === 5 || computerScore === 5) {
    endGame();
  }
}

// Random computer choice
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * choices.length)];
}

// End game
function endGame() {
  if (playerScore === 5) {
    gameWinner.textContent = "🎉 You won the game!";
  } else {
    gameWinner.textContent = "💀 Computer won the game!";
  }

  // Disable buttons
  rockBtn.disabled = true;
  paperBtn.disabled = true;
  scissorsBtn.disabled = true;
}

// Event listeners
rockBtn.addEventListener("click", () => playRound("rock"));
paperBtn.addEventListener("click", () => playRound("paper"));
scissorsBtn.addEventListener("click", () => playRound("scissors"));
