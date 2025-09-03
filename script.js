console.log("Hello!! Welcome to the Rock, Paper, Scissors game!");
// function to get a random computer selection
function getComputerChoice(){
    let randomNum = Math.floor(Math.random() * 3);
    let choice = "";

    if (randomNum === 0){
        choice = "rock";
    }else if (randomNum === 1){
        choice = "paper";
    }else{
        choice = "scissors";
    }

    return choice;
}
//console.log(getComputerChoice()); //test for computer selection.

// function to get the user input
function getHumanChoice(){
    let userInput = prompt("Enter rock, paper or scissors:");

    if (!userInput) return undefined; // in case user presses cancel or enters nothing

    userInput = userInput.toLowerCase(); // make it case-insensitive

    if (userInput === "rock" || userInput === "paper" || userInput === "scissors") {
        return userInput;
    } else {
        return undefined; // return undefined for invalid input
    }
}

//console.log(getHumanChoice()); // test to get human choice.

let humanScore = 0;
let computerScore = 0; 


function playGame(){
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log("It's a tie!");
        } else if (
            (computerChoice === "rock" && humanChoice === "scissors") ||
            (computerChoice === "paper" && humanChoice === "rock") ||
            (computerChoice === "scissors" && humanChoice === "paper")
        ) {
            computerScore++;
            console.log("You lose! " + (computerChoice) + " beats " + (humanChoice) + ".");
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            humanScore++;
            console.log("You win! " + (humanChoice) + " beats " + (computerChoice) + ".");
        } else {
            console.log("Invalid choice by human. Please choose rock, paper, or scissors.");
        }

        console.log("Current Score: You " + humanScore + " - Computer " + computerScore)
    }

    //  let humanSelection = getHumanChoice();
    //  let computerSelection = getComputerChoice();

    console.log("Round 1");
    playRound(getHumanChoice(), getComputerChoice());
    console.log("Round 2");
    playRound(getHumanChoice(), getComputerChoice());
    console.log("Round 3");
    playRound(getHumanChoice(), getComputerChoice());
    console.log("Round 4");
    playRound(getHumanChoice(), getComputerChoice());
    console.log("Round 5");
    playRound(getHumanChoice(), getComputerChoice());

    //declare winner
    console.log("Game Over !");
    if (humanScore > computerScore){
        console.log("You win the game!")
    } else if(computerScore > humanScore){
        console.log("You lose the game!")
    } else {
        console.log("It's a tie!")
    }
}
playGame();
