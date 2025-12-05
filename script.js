document.addEventListener('DOMContentLoaded', () => {
    // --- Dice Roll Logic ---
    const rollButton = document.getElementById('roll-button');
    const diceResultDisplay = document.getElementById('dice-result');

    rollButton.addEventListener('click', () => {
        // Generate a random number between 1 and 6 (for a standard D6)
        const roll = Math.floor(Math.random() * 6) + 1;
        
        // Display the result
        diceResultDisplay.textContent = `Roll: ${roll} 🔥`;

        // Optional: Add a brief animation/class for visual feedback
        diceResultDisplay.classList.add('rolled');
        setTimeout(() => {
            diceResultDisplay.classList.remove('rolled');
        }, 300);
    });

    // --- Timer Logic ---
    const timerDisplay = document.getElementById('timer-display');
    const timerInput = document.getElementById('timer-input');
    const startTimerButton = document.getElementById('start-timer-button');
    let countdownInterval;

    function formatTime(seconds) {
        const min = String(Math.floor(seconds / 60)).padStart(2, '0');
        const sec = String(seconds % 60).padStart(2, '0');
        return `${min}:${sec}`;
    }

    function startTimer() {
        // Clear any existing timer
        clearInterval(countdownInterval);
        
        // Get the time from the input field
        let timeRemaining = parseInt(timerInput.value, 10);
        
        if (isNaN(timeRemaining) || timeRemaining <= 0) {
            alert('Please enter a valid time (in seconds).');
            return;
        }

        // Disable input and button while timer is running
        timerInput.disabled = true;
        startTimerButton.disabled = true;
        
        // Initialize display
        timerDisplay.textContent = formatTime(timeRemaining);

        // Start the countdown
        countdownInterval = setInterval(() => {
            timeRemaining--;
            timerDisplay.textContent = formatTime(timeRemaining);

            if (timeRemaining <= 0) {
                clearInterval(countdownInterval);
                timerDisplay.textContent = 'TIME UP!';
                alert('The battle timer has expired!');
                
                // Re-enable controls
                timerInput.disabled = false;
                startTimerButton.disabled = false;
            }
        }, 1000); // Update every 1 second (1000 milliseconds)
    }

    startTimerButton.addEventListener('click', startTimer);
});