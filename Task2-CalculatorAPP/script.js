const display = document.getElementById("display");

const buttons = document.querySelectorAll(".btn");
const equals = document.getElementById("equals");
const clear = document.getElementById("clear");
const deleteBtn = document.getElementById("delete");

// Append value to display
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        display.value += btn.innerText;
    });
});

// Evaluate expression
equals.addEventListener("click", () => {
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Error";
    }
});

// Clear display
clear.addEventListener("click", () => {
    display.value = "";
});

// Delete last character
deleteBtn.addEventListener("click", () => {
    display.value = display.value.slice(0, -1);
});
