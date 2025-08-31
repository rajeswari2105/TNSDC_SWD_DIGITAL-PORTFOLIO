// Toggle Dark/Light Theme
const toggleBtn = document.getElementById('toggle-theme');
toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Increase / Reset Name Size
const nameEl = document.querySelector('.student-name');
const increaseBtn = document.getElementById('increase-name');
let isLarge = false;

increaseBtn.addEventListener('click', () => {
  if (!isLarge) {
    nameEl.style.fontSize = "50px";
    isLarge = true;
  } else {
    nameEl.style.fontSize = "36px";
    isLarge = false;
  }
});