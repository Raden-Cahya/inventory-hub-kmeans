document.addEventListener('DOMContentLoaded', () => {

  // --- 1. LIVE CLOCK ---
  function updateLiveClock() {
    const clockElement = document.getElementById('live-clock');
    if (!clockElement) return;
    const now = new Date();
    const date = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockElement.textContent = `${date}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  }
  setInterval(updateLiveClock, 1000);
  updateLiveClock();

});