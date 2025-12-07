function getComputerChoice()
{
    let randomNumber = Math.floor(Math.random() * (3 - 1 + 1) + 1);

    switch (randomNumber)
    {
        case 1:
            return "rock";
            break;
        case 2:
            return "paper";
            break;
        case 3:
            return "scissors";
            break;
        default:
    }
}

let computerChoice = getComputerChoice();
console.log(computerChoice)

function getHumanChoice()
{
    let playerChoice = prompt("Rock, paper or scissors", "rock")
    console.log(playerChoice)
}

let humanChoice = getHumanChoice();
console.log(humanChoice)

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice)
{
    //humanChoice.toLowerCase();
    //computerChoice.toLowerCase();

    if(humanChoice === "rock" && computerChoice === "paper")
    {
        return computerScore += 1;
    } 
    else if (humanChoice === "rock" && computerChoice === "scissors")
    {
        return computerScore += 1;
    } 
    else if (humanChoice === "scissors" && computerChoice === "paper")
    {
        return humanScore += 1;
    }
    else if (humanChoice === "scissors" && computerChoice === "rock")
    {
        return computerScore += 1;
    }
    else if (humanChoice === "paper" && computerChoice === "rock")
    {
        return humanScore += 1;
    }
    else if (humanChoice === "paper" && computerChoice === "scissors")
    {
        return computerChoice += 1;
    }
    else if (humanChoice === computerChoice)
    {
        return "try again";
    }
    
    return `This your score ${humanScore} & this is my score ${computerScore}`
}

playRound();

