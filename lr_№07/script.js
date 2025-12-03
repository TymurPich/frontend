let answers = ["Так", "Ні"];

let container = document.createElement("div");
container.className = "container";

let input = document.createElement("input");

input.type = "text";
input.id = "questionInput";
input.placeholder = "Задайте питання";
input.autocomplete = "off";

let magicBall = document.createElement("div");
magicBall.className = "magic-ball";

let answerSpan = document.createElement("span");
answerSpan.className = "answer-text";
answerSpan.innerText = "";

magicBall.appendChild(answerSpan);
container.appendChild(input);
container.appendChild(magicBall);
document.body.appendChild(container);

function getAnswer()
{
    let question = input.value;

    if (question === "")
    {
        input.placeholder = "Спочатку напишіть питання!";

        setTimeout(() =>
        {
            input.placeholder = "Задайте питання";
        }, 1500);

        return;
    }
    else if (question[question.length - 1] !== "?")
	{
		input.value = "";
		input.placeholder = "Яке питання без знаку питання?";

        setTimeout(() =>
        {
            input.placeholder = "Задайте питання";
        }, 1500);

        return;
	}

    let randomIndex = Math.floor(Math.random() * answers.length);
    let randomAnswer = answers[randomIndex];
    answerSpan.innerText = randomAnswer;
}

input.addEventListener("keyup", function (event)
{
    if (event.code === "Enter")
    {
        getAnswer();
    }
});

