const questions = [
    {
        question : "What is the first song that u heard me singing?",
        options : [
            "Priyatama priyatama - from Majili",
            "Priyatama neevachata kusalama - from Guna"
        ],
        answer : "Priyatama neevachata kusalama - from Guna"
    },
    {
        question : "What is the first thing i had bought for you?",
        options : ["Kadiyam","Ice-cream"],
        answer : "Kadiyam"
    },
    {
        question : "Craziest thing we had done so far!",
        options : [
            "Prank with Patnam Manoj",
            "Making me run for my phone"
        ],
        answer : "Making me run for my phone"
    },
    {
        question : "First time we out to a restaurant?",
        options : [
            "Barkaas Indo-Arabic Restaurant",
            "Arabian Royal Mandi"
        ],
        answer : "Barkaas Indo-Arabic Restaurant"
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("results");
const quizContainer = document.getElementById("quiz-container");
const birthdayScreen = document.getElementById("birthday-screen");

showQuestion();

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;

    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.addEventListener("click", () => selectAnswer(button, currentQuestion.answer));
        optionsEl.appendChild(button);
    });
}

function resetState() {
    nextBtn.style.display = "none";
    optionsEl.innerHTML = "";
}

function selectAnswer(selectedBtn, correctAnswer) {
    const buttons = optionsEl.querySelectorAll("button");

    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        }
    });

    if (selectedBtn.textContent === correctAnswer) {
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionEl.style.display = "none";
    optionsEl.style.display = "none";
    nextBtn.style.display = "none";

    resultEl.innerHTML = `💖 You scored ${score} / ${questions.length} 💖`;

    setTimeout(showBirthdayMessage, 2500);
}

function showBirthdayMessage() {
    quizContainer.style.display = "none";
    birthdayScreen.style.display = "flex";
}
