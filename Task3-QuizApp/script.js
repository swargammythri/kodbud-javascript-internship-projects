const questions = [
    {
        question: "What is the capital of India?",
        options: ["Delhi", "Mumbai", "Kolkata", "Chennai"],
        answer: "Delhi"
    },
    {
        question: "Which language runs in the browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        answer: "JavaScript"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Central Style Sheets",
            "Cascading Style Sheets",
            "Cascading Simple Sheets",
            "Computer Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    }
];

let currentIndex = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");

// Load question
function loadQuestion() {
    optionsEl.innerHTML = "";

    const current = questions[currentIndex];
    questionEl.innerText = current.question;

    current.options.forEach(option => {
        const div = document.createElement("div");
        div.innerText = option;
        div.classList.add("option");

        div.addEventListener("click", () => {
            if (option === current.answer) {
                score++;
            }
            nextQuestion();
        });

        optionsEl.appendChild(div);
    });
}

// Next question
function nextQuestion() {
    currentIndex++;

    if (currentIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

// Show final result
function showResult() {
    quizEl.classList.add("hide");
    resultEl.classList.remove("hide");
    scoreEl.innerText = `${score} / ${questions.length}`;
}

// Button click (optional navigation)
nextBtn.addEventListener("click", () => {
    nextQuestion();
});

// Start quiz
loadQuestion();