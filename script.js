// Get all habit boxes
const habitsContainer = document.getElementById('habits')
const addHabitBtn = document.getElementById('btn-add-habit')
const newHabitName = document.getElementById('new-habit-name')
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

function creatHabit(name){
    const habitDiv = document.createElement('div');
    habitDiv.classList.add('habit');

    habitDiv.innerHTML =` 
    <h2>${name}</h2>
    <p>Streak: <span class = "streak-count">0</span> days</p>
    <button class = "btn-done">Mark as DONE today</button>
    `;

    habitsContainer.appendChild(habitDiv);

    const button = habitDiv.querySelector('.btn-done');
    const streakText = habitDiv.querySelector('.streak-count');

    let streak = 0;

    button.addEventListener('click', ()=>{
        streak++;
        streakText.textContent = streak;
    });

}
addHabitBtn.addEventListener('click', ()=>{
    const name = newHabitName.value.trim();
    if (name === "") return;
    creatHabit(name);
    newHabitName.value = "";
});