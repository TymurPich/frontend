const suits = ["diamonds", "hearts", "clubs", "spades"];

const cardsData = [
    { value: 6, fileCode: "06" }, 
    { value: 7, fileCode: "07" },
    { value: 8, fileCode: "08" },
    { value: 9, fileCode: "09" },
    { value: 10, fileCode: "10" },
    { value: 2, fileCode: "J" },  
    { value: 3, fileCode: "Q" }, 
    { value: 4, fileCode: "K" },  
    { value: 11, fileCode: "A" }  
];


let userTotal = 0;
let compTotal = 0;
let round = 0;
const maxRounds = 3;


const userScoreEl = document.getElementById("userScore");
const compScoreEl = document.getElementById("compScore");
const userNameEl = document.getElementById("userName");
const roundEl = document.getElementById("roundCounter");
const messageEl = document.getElementById("message");
const buttonEl = document.getElementById("generate");

const userCardEl = document.getElementById("userCardImg");
const compCardEl = document.getElementById("compCardImg");

window.onload = function ()
{
    let name = prompt("Введіть ваше ім'я:", "Гравець");
    if (name === null || name.trim() === "")
    {
        name = "Гравець";
    }
    userNameEl.innerText = name;
    updateUI();
};

buttonEl.addEventListener("click", function ()
{
    if (round >= maxRounds)
    {
        resetGame();
    }

    round++;

    const userCard = getRandomCard();
    const compCard = getRandomCard();

    userTotal += userCard.value;
    compTotal += compCard.value;

    renderCardImage(userCardEl, userCard);
    renderCardImage(compCardEl, compCard);

    userScoreEl.innerText = userTotal;
    compScoreEl.innerText = compTotal;

    updateUI();

    if (round === maxRounds)
    {
        finishGame();
    }
    else
    {
        messageEl.innerText = "Раунд завершено. Тисніть ще!";
    }
});

function resetGame()
{
    userTotal = 0;
    compTotal = 0;
    round = 0;

    userScoreEl.innerText = "0";
    compScoreEl.innerText = "0";

    userCardEl.style.display = "none";
    userCardEl.src = "";
    compCardEl.style.display = "none";
    compCardEl.src = "";

    buttonEl.innerText = "Згенерувати";
    buttonEl.style.backgroundColor = "#00FF00";
    messageEl.innerText = "Натисніть кнопку";
    messageEl.style.color = "#333";
}

function getRandomCard()
{
    const randIndex = Math.floor(Math.random() * cardsData.length);
    const cardBase = cardsData[randIndex];

    const randSuit = suits[Math.floor(Math.random() * suits.length)];

    return {
        value: cardBase.value,
        fileCode: cardBase.fileCode,
        suit: randSuit
    };
}

function renderCardImage(imgElement, cardObj)
{
    const fileName = "img/card_" + cardObj.suit + "_" + cardObj.fileCode + ".png";

    imgElement.src = fileName;
    imgElement.style.display = "block"; 
}

function updateUI()
{
    let displayRound = round === 0 ? 1 : round;

    if (displayRound <= maxRounds)
    {
        roundEl.innerText = "Спроба " + displayRound + " з " + maxRounds;
    }
    else
    {
        roundEl.innerText = "Гру завершено";
    }
}

function finishGame()
{
    let resultMessage = "";
    if (userTotal > compTotal)
    {
        resultMessage = "Вітаємо! Ви перемогли!";
        messageEl.style.color = "green";
    }
    else if (compTotal > userTotal)
    {
        resultMessage = "На жаль, комп'ютер переміг.";
        messageEl.style.color = "red";
    }
    else
    {
        resultMessage = "Нічия!";
        messageEl.style.color = "blue";
    }

    messageEl.innerText = resultMessage;
    buttonEl.innerText = "Зіграти ще";
    buttonEl.style.backgroundColor = "#FFD700";
}