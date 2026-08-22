/* ------------------ NAVIGATION ------------------ */
function goHome() {
  window.location.href = "../home.html";
}
window.goHome = goHome;

/* ------------------ LOAD SAVED COMPLETED GOALS ------------------ */
let completedGoals = JSON.parse(localStorage.getItem("completedGoals")) || [];

/* ------------------ TOGGLE COMPLETE ------------------ */
function toggleGoal(li) {
  const text = li.textContent.trim();

  li.classList.toggle("completed");

  if (li.classList.contains("completed")) {
    if (!completedGoals.includes(text)) {
      completedGoals.push(text);
    }
  } else {
    completedGoals = completedGoals.filter((t) => t !== text);
  }

  localStorage.setItem("completedGoals", JSON.stringify(completedGoals));

  updateProgress();
}

/* ------------------ UPDATE PROGRESS BAR ------------------ */
function updateProgress() {
  const items = document.querySelectorAll("#goalList li");
  const completed = document.querySelectorAll("#goalList li.completed");

  const percent =
    items.length === 0
      ? 0
      : Math.round((completed.length / items.length) * 100);

  document.getElementById("progressFill").style.width = percent + "%";
  document.getElementById("progressPercent").textContent = percent + "%";
}

/* ------------------ INIT ------------------ */
function initGoals() {
  const items = document.querySelectorAll("#goalList li");

  items.forEach((li) => {
    const color = li.getAttribute("data-color") || "#ffb6c1";
    li.style.borderLeft = `10px solid ${color}`;

    const text = li.textContent.trim();

    if (completedGoals.includes(text)) {
      li.classList.add("completed");
    }

    li.onclick = () => toggleGoal(li);
  });

  updateProgress();
}

initGoals();
