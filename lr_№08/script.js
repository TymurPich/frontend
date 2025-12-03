let userScore = 0;
let compScore = 0;
const targetScore = 3;

const userScoreEl = document.getElementById("userScore");
const compScoreEl = document.getElementById("compScore");
const userNumEl = document.getElementById("userNumber");
const compNumEl = document.getElementById("compNumber");
const userNameEl = document.getElementById("userName");
const buttonEl = document.getElementById("generate");
const statusMsg = document.getElementById("message");


window.onload = function ()
{
    let name = prompt("Введіть ваше ім'я:", "Гравець");

    if (name === null || name.trim() === "")
    {
        name = "Гравець";
    }

    userNameEl.innerText = name;
};

buttonEl.addEventListener("click", function ()
{

    let randomValue = Math.floor(Math.random() * 10) + 1;
    userNumEl.value = randomValue;
    userNumEl.innerText = randomValue;

    randomValue = Math.floor(Math.random() * 10) + 1;
    compNumEl.value = randomValue;
    compNumEl.innerText = randomValue;

    if (userNumEl.value > compNumEl.value) {
        userScore++;
        userScoreEl.innerText = userScore;
        statusMsg.innerText = "Ви виграли цей раунд!";
        statusMsg.style.color = "green";
    } else if (userNumEl.value < compNumEl.value) {
        compScore++;
        compScoreEl.innerText = compScore;
        statusMsg.innerText = "Комп'ютер виграв цей раунд!";
        statusMsg.style.color = "red";
    } else {
        statusMsg.innerText = "Нічия!";
        statusMsg.style.color = "black";
    }

    if (userScore === targetScore)
        endGame("Вітаємо! Ви перемогли у грі!");

    else if (compScore === targetScore)
        endGame("На жаль, комп'ютер переміг.");

});

function endGame(message)
{
    setTimeout(function () {
        alert(message);
        resetGame();
    }, 10);
}

function resetGame() {
    userScore = 0;
    compScore = 0;

    userScoreEl.innerText = "0";
    compScoreEl.innerText = "0";
    userScoreEl.value = 0;
    compScoreEl.value = 0;
    userNumEl.innerText = "?";
    compNumEl.innerText = "?";

    statusMsg.innerText = "Нова гра! Граємо до 3 перемог.";
    statusMsg.style.color = "black";
}