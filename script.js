const festivalStart = new Date("2026-05-30T13:00:00+02:00").getTime();
const festivalEnd = new Date("2026-05-30T23:00:00+02:00").getTime();

const elements = {
  days: document.querySelector("[data-countdown-days]"),
  hours: document.querySelector("[data-countdown-hours]"),
  minutes: document.querySelector("[data-countdown-minutes]"),
  seconds: document.querySelector("[data-countdown-seconds]"),
  status: document.querySelector("[data-countdown-status]"),
};

function pad(value) {
  return String(value).padStart(2, "0");
}

function setCountdown(days, hours, minutes, seconds) {
  elements.days.textContent = pad(days);
  elements.hours.textContent = pad(hours);
  elements.minutes.textContent = pad(minutes);
  elements.seconds.textContent = pad(seconds);
}

function updateCountdown() {
  const now = Date.now();
  const distance = festivalStart - now;

  if (now >= festivalEnd) {
    setCountdown(0, 0, 0, 0);
    elements.status.textContent = "Planet Paradigm 2026 is complete.";
    return;
  }

  if (distance <= 0) {
    setCountdown(0, 0, 0, 0);
    elements.status.textContent = "Planet Paradigm is live.";
    return;
  }

  const totalSeconds = Math.floor(distance / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  setCountdown(days, hours, minutes, seconds);
  elements.status.textContent = "Counting down to May 30, 2026 at 13:00.";
}

updateCountdown();
window.setInterval(updateCountdown, 1000);
