const exercises = [
  "10 push-ups 💪",
  "20 squats 🏋️‍♀️",
  "30 sek planke 🧘‍♂️",
  "15 sit-ups 🏋️",
  "20 jumping jacks 🤸‍♂️",
  "10 burpees 😅",
  "20 lunges (hver fot) 🏃‍♀️"
];

const exerciseEl = document.getElementById("exercise");
const button = document.getElementById("newExercise");

// Velg dagens øvelse basert på dato
const today = new Date();
const dayIndex = today.getDate() % exercises.length;
exerciseEl.textContent = exercises[dayIndex];

button.addEventListener("click", () => {
  const random = Math.floor(Math.random() * exercises.length);
  exerciseEl.textContent = exercises[random];
});
