let userScore;
let computerScore;

function resetScore() {
    userScore = 0;
    computerScore = 0;
}

function getUserChoice() {
    let userChoice;
    let userInput;
    userInput = prompt("Please enter your choice: 1=rock, 2=paper, or 3=scissors.");
    if (userInput === "1") {
        userChoice = "rock";
    } else if (userInput === "2") {
        userChoice = "paper";
    } else if (userInput === "3") {
        userChoice = "scissors";
    } else {
        alert("Invalid input. Please enter 1, 2, or 3.");
        return getUserChoice();
    }
    return userChoice;
}

function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 3) + 1;
    let computerChoice;
    if (randomNumber === 1) {
        computerChoice = "rock";
    } else if (randomNumber === 2) {
        computerChoice = "paper";
    } else if (randomNumber === 3) {
        computerChoice = "scissors";
    }
    return computerChoice;
}

function announceChoices(userChoice, computerChoice) {
    alert("User choice: " + userChoice);
    alert("Computer choice: " + computerChoice);
}

function determineWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        alert("It's a tie! User score: " + userScore + " Computer score: " + computerScore);
        return "tie";
    } else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        userScore++;
        alert("User wins! User score: " + userScore + " Computer score: " + computerScore);
        return "user wins";
    } else {
        computerScore++;
        alert("Computer wins! User score: " + userScore + " Computer score: " + computerScore);
        return "user loses";
    }
}

function playGame() {
    resetScore();
    while (userScore < 5 && computerScore < 5) {
        let userChoice = getUserChoice();
        let computerChoice = getComputerChoice();
        announceChoices(userChoice, computerChoice);
        determineWinner(userChoice, computerChoice);
    }
    if (userScore === 5) {
        alert("Congratulations! You won the game!");
    } else {
        alert("Sorry! The computer won the game!");
    }
}

function gameLoop() {
    let playAgain = true;
    while (playAgain) {
        playGame();
        playAgain = confirm("Do you want to play again?");
    }
    alert("Thanks for playing! Goodbye!");
}

gameLoop();

/*
let game continue until 5 wins or user exits
*/