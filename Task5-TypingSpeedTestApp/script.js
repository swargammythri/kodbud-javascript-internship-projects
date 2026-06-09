const paragraphs = [
    "JavaScript is a powerful programming language used in web development.",
    "Typing speed is measured in words per minute and accuracy is very important.",
    "Practice makes a man perfect and improves your coding skills every day.",
    "Frontend development includes HTML CSS and JavaScript."
];

const paragraphEl = document.getElementById("paragraph");
const inputEl = document.getElementById("input");
const submitBtn = document.getElementById("submitBtn");
const resultEl = document.getElementById("result");

let startTime;

// Random paragraph
function loadParagraph() {
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    paragraphEl.innerText = paragraphs[randomIndex];
}

loadParagraph();

// Start timer on first typing
inputEl.addEventListener("focus", () => {
    startTime = new Date().getTime();
});

// Calculate result
submitBtn.addEventListener("click", () => {

    const endTime = new Date().getTime();

    const timeTaken = (endTime - startTime) / 1000; // seconds

    const textEntered = inputEl.value;

    const words = textEntered.trim().split(" ").filter(word => word !== "");

    const wpm = Math.round((words.length / timeTaken) * 60);

    const originalText = paragraphEl.innerText;

    let errors = 0;

    for (let i = 0; i < Math.min(originalText.length, textEntered.length); i++) {
        if (originalText[i] !== t extEntered[i]) {
            errors++;
        }
    }

    errors += Math.abs(originalText.length - textEntered.length);

    resultEl.classList.remove("hide");

    resultEl.innerHTML =
        `⏱ Time: ${timeTaken.toFixed(2)} sec <br>
         ⚡ WPM: ${wpm} <br>
         ❌ Errors: ${errors}`;
});