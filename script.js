function getComputerChoice() {
    const choice = Math.floor(Math.random() * 3)
    if (choice == 0) return "rock"
    if (choice == 1) return "scissors"
    else return "paper"
}

function getHumanChoice() {
    let choice = prompt("Input rock, paper or scissor")
    while (choice < 0 || choice > 2) {
        choice = prompt("Try Again.")
    }
    return choice.toLowerCase()
}


function playGame() {

    let humanScore = 0
    let computerScore = 0

    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            console.log(`Its a Tie! You played ${humanChoice} and the computer played ${computerChoice}`)
            return
        }
        if (humanChoice === "rock") {
            if (computerChoice === "scissors") {
                console.log(`You win! ${humanChoice} beats ${computerChoice}`)
                humanScore++
            }
            else if (computerChoice === "paper") {
                console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
                computerScore++
            }
        }
        if (humanChoice === "paper") {

            if (computerChoice === "scissors") {
                console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
                computerScore++
            }
            else if (computerChoice === "rock") {
                console.log(`You win! ${humanChoice} beats ${computerChoice}`)
                humanScore++
            }
        }
        if (humanChoice === "scissors") {
            if (computerChoice === "rock") {
                console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
                computerScore++
            }
            else if (computerChoice === "paper") {
                console.log(`You win! ${humanChoice} beats ${computerChoice}`)
                humanScore++
            }
        }
        return
    }

    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice())
    }

    console.log(`Final Score : Human ${humanScore} Computer ${computerScore}`)

}

playGame()
