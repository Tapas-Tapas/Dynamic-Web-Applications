function startCountdown() {
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    function updateTimer() {
        const now = new Date();

        // Set target to midnight of the NEXT day
        const tomorrow = new Date();
        tomorrow.setDate(now.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);

        // Calculate the difference in seconds
        const totalSecondsLeft = (tomorrow - now) / 1000;

        const hours = Math.floor(totalSecondsLeft / 3600);
        const minutes = Math.floor((totalSecondsLeft % 3600) / 60);
        const seconds = Math.floor(totalSecondsLeft % 60);

        // Update the HTML
        // Use padStart to add a leading zero if the number is less than 10
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    // Update the timer immediately and then every second
    updateTimer();
    setInterval(updateTimer, 1000);
}

startCountdown();
