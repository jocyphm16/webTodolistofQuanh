// ---------------- To-Do List ----------------
const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const message = document.getElementById("message");

addBtn.addEventListener("click", () => {
  const taskText = input.value.trim();
  if (taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✅";
  completeBtn.classList.add("complete-btn");

  completeBtn.addEventListener("click", () => {
    li.remove();
    message.textContent =
      "Quỳnh Anh hoàn thành được 1 việc rồi, giỏi quá đi, cố lên em nhá!";

    // Message tự biến mất sau 7 giây
    setTimeout(() => {
      message.textContent = "";
    }, 7000);
  });

  li.appendChild(completeBtn);
  taskList.appendChild(li);
  input.value = "";
});

// ---------------- Countdown ----------------
function startCountdown(targetDate) {
  const countdownEl = document.getElementById("countdown");

  function updateCountdown() {
    const now = new Date();
    const distance = targetDate - now;

    if (distance <= 0) {
      countdownEl.textContent = "Đã đến ngày!";
      clearInterval(interval);
      return;
    }

    const weeks = Math.floor(distance / (1000 * 60 * 60 * 24 * 7));
    const days = Math.floor(
      (distance % (1000 * 60 * 60 * 24 * 7)) / (1000 * 60 * 60 * 24)
    );
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownEl.textContent =
      weeks + " tuần " +
      days + " ngày " +
      hours + " giờ " +
      minutes + " phút " +
      seconds + " giây";
  }

  updateCountdown();
  const interval = setInterval(updateCountdown, 1000);
}

// Ví dụ đếm ngược tới Tết 2026
const targetDate = new Date("2026-06-15T00:00:00");
startCountdown(targetDate);
