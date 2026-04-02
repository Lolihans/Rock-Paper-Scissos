let userScore = 0;
let computerScore = 0;

let buttonContainer = document.querySelector('#buttonContainer');
let resultContainer = document.querySelector('#result');

buttonContainer.addEventListener('click', (event) => {
    let userChoice;

    switch (event.target.id) {
        case 'rock':
            userChoice = 'rock';
            break
        case 'paper':
            userChoice = 'paper';
            break
        case 'scissors':
            userChoice = 'scissors';
            break
        default:
            return
    }
    startPlaythrough(userChoice);
});

function resetScore() {
    userScore = 0;
    computerScore = 0;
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
    resultContainer.textContent = "User choice: " + userChoice;
    resultContainer.textContent += "\nComputer choice: " + computerChoice + "\n";
}

function determineWinner(userChoice, computerChoice) {
    if (userChoice === computerChoice) {
        resultContainer.textContent += "\nIt's a tie!\nUser score: " + userScore + "\nComputer score: " + computerScore;
        return
    } else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        userScore++;
        resultContainer.textContent += "\nUser wins!\nUser score: " + userScore + "\nComputer score: " + computerScore;
        if (userScore === 5) {
            endGame('user');
        }
        return
    } else {
        computerScore++;
        resultContainer.textContent += "\nComputer wins!\nUser score: " + userScore + "\nComputer score: " + computerScore;
        if (computerScore === 5) {
            endGame('computer');
        }
        return
    }
}

function endGame(winner) {
    if (winner === 'user') {
        resultContainer.textContent += "\nCongratulations! You won the game!";
        resetScore();
    } else {
        resultContainer.textContent += "\nSorry! The computer won the game!";
        resetScore();
    }
}

function startPlaythrough(userChoice) {
    let computerChoice = getComputerChoice();
    announceChoices(userChoice, computerChoice);
    determineWinner(userChoice, computerChoice);
}