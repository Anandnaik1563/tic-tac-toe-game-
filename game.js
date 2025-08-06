let yourscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");

const msg = document.querySelector("#msg");

const yourscorepara = document.querySelector("#your-score");
const compscorepara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    console.log("game was a draw.");
    msg.innerText = "Game was a draw! Play again.";
    msg.style.backgroundColor = "black";
};

const showWinner = (userWin, yourChoice, compChoice) => {
    if (userWin) {
        yourscore++;
        yourscorepara.innerText = yourscore; // Corrected
        console.log("You win!");
        msg.innerText = `You win! Your ${yourChoice} beats ${compChoice}`; // Corrected template literal
        msg.style.backgroundColor = "green";
    } else {
        compscore++;
        compscorepara.innerText = compscore; // Corrected
        console.log("Computer wins!");
        msg.innerText = `Computer wins! ${compChoice} beats your ${yourChoice}`; // Corrected template literal
        msg.style.backgroundColor = "red";
    }
};

const playGame = (yourChoice) => {
    console.log("Your choice =", yourChoice);
    const compChoice = genCompChoice();
    console.log("Computer choice =", compChoice);

    if (yourChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (yourChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (yourChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, yourChoice, compChoice);
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const yourChoice = choice.getAttribute("id");
        console.log("Choice was clicked:", yourChoice);
        playGame(yourChoice); // Call playGame when a choice is made
    });
});
