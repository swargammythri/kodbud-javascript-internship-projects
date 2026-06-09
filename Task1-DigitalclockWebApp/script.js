let is24Hour = true;

function updateClock() {

    // Get current date and time
    const now = new Date();

    // Extract hours, minutes, seconds
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    let ampm = "";

    // Convert to 12-hour format if needed
    if (!is24Hour) {

        ampm = hours >= 12 ? " PM" : " AM";

        hours = hours % 12;

        if (hours === 0) {
            hours = 12;
        }
    }

    // Add leading zeros
    hours = String(hours).padStart(2, '0');
    minutes = String(minutes).padStart(2, '0');
    seconds = String(seconds).padStart(2, '0');

    // Display time
    document.getElementById("clock").innerText =
        `${hours}:${minutes}:${seconds}${ampm}`;
}

// Toggle between 12hr and 24hr
function toggleFormat() {
    is24Hour = !is24Hour;
    updateClock();
}

// Update clock every second
setInterval(updateClock, 1000);

// Initial function call
updateClock();