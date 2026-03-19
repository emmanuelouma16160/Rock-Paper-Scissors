const choices = ['rock', 'paper', 'scissors'];

let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {

    let computerChoice = choices[Math.floor(Math.random() * choices.length)];

    let result = "";

    if (playerChoice === computerChoice) {
        result = "Tie!";
    } 
    else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = "You win!";
        playerScore++;
    } 
    else {
        result = "Computer wins!";
        computerScore++;
    }

    updateResult(`You chose ${playerChoice}, Computer chose ${computerChoice}. ${result}`);
    updateScore();
}

function updateScore() {
    document.getElementById("playerScore").textContent = "Your Score: " + playerScore;
    document.getElementById("computerScore").textContent = "Computer Score: " + computerScore;
}

function updateResult(result) {
    document.getElementById("result").textContent = result;
}
