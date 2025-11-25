// Get all habit boxes
const habits = document.querySelectorAll('.habit');

// Loop through each habit
habits.forEach((habit) => {
    const button = habit.querySelector('.btn-done');
    const streakText = habit.querySelector('.streak-count');
    let streak = 0;
    button.addEventListener('click', () => {
        streak++;
        streakText.textContent = streak;
    });
});