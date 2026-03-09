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

playGame();
/*

compare user input and random number to determine winner
if input and number are the same, print tie
if user wins, print user wins
if user loses, print user loses

is user wins, add 1 to user score
if user loses, add 1 to computer score

print user score and computer score

let game continue until 5 wins or user exits
*/