const countdown = document.querySelector(".countdown__control");
const countdownTime = document.querySelector(".countdown__time");
const duration = Number(countdown.dataset.duration) * 1000;

let remaining = duration;
let deadline = 0;
let interval = 0;

function renderCountdown() {
  const seconds = Math.ceil(remaining / 1000);
  const time = [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60];
  const formattedTime = time.map((unit) => String(unit).padStart(2, "0")).join(":");

  if (countdownTime.textContent !== formattedTime) {
    countdownTime.textContent = formattedTime;
  }
}

function stopCountdown(state, label) {
  window.clearInterval(interval);
  interval = 0;
  countdown.dataset.state = state;
  countdown.setAttribute("aria-label", label);
}

function tick() {
  remaining = Math.max(0, deadline - Date.now());
  renderCountdown();
  if (remaining === 0) {
    stopCountdown("finished", "Restart countdown");
  }
}

function startCountdown() {
  deadline = Date.now() + remaining;
  countdown.dataset.state = "running";
  countdown.setAttribute("aria-label", "Pause countdown");
  interval = window.setInterval(tick, 200);
  tick();
}

countdown.addEventListener("click", () => {
  if (interval) {
    tick();
    if (remaining > 0) {
      stopCountdown("paused", "Resume countdown");
    }
    return;
  }
  if (remaining === 0) {
    remaining = duration;
  }
  startCountdown();
});

countdown.disabled = false;
startCountdown();

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelectorAll(".event-alert").forEach((alert) => {
  alert.addEventListener("click", () => {
    if (reducedMotion.matches) {
      return;
    }
    alert.getAnimations().forEach((animation) => animation.cancel());
    alert.animate(
      [
        { opacity: 0.35, transform: "translateY(5px) scale(.98)" },
        { opacity: 1, transform: "translateY(0) scale(1.015)", offset: 0.65 },
        { opacity: 1, transform: "translateY(0) scale(1)" }
      ],
      { duration: 540, easing: "ease-out" }
    );
  });
});
