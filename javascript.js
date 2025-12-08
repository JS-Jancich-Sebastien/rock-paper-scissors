let playerScore = 0;
let computerScore = 0;


function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}


function playRound(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return "It's a tie!";
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        playerScore++;
        return `You win! ${playerChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        return `You lose! ${computerChoice} beats ${playerChoice}`;
    }
}


function playGame(playerChoice) {
    const computerChoice = getComputerChoice();
    const resultMessage = playRound(playerChoice, computerChoice);


    document.getElementById('results').textContent = 
        `You chose: ${playerChoice}. Computer chose: ${computerChoice}. ${resultMessage}`;


    document.getElementById('score').textContent = 
        `Score: Player ${playerScore} - Computer ${computerScore}`;
}