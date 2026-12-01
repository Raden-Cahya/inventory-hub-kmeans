/* ================================================================
   INVENTORYHUB — inventory_detail.js
   Lokasi: analisis/static/analisis/js/inventory_detail.js
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Jam Live ---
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

  // --- 2. Chart Trend Penjualan (Line Chart Smooth) ---
  const trendCanvas = document.getElementById('trendChart');
  if (trendCanvas) {
    const ctx = trendCanvas.getContext('2d');
    
    // Ambil data penjualan dari HTML untuk base hitungan simulasi trend
    const baseVal = parseInt(trendCanvas.dataset.penjualan) || 100;
    
    // Simulasi data 6 bulan terakhir biar grafiknya gak kosong
    const dataValues = [
      Math.max(0, baseVal - 30), 
      Math.max(0, baseVal - 15), 
      baseVal + 10, 
      baseVal - 5, 
      baseVal + 25, 
      baseVal
    ];

    // Bikin gradient untuk fill bawah garisnya biar elegan
    const gradient = ctx.createLinearGradient(0, 0, 0, 350);
    gradient.addColorStop(0, 'rgba(29, 78, 216, 0.4)'); // Royal Blue transparent
    gradient.addColorStop(1, 'rgba(29, 78, 216, 0.0)');

    new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'], // Simulasi Bulan
        datasets: [{
          label: 'Unit Terjual',
          data: dataValues,
          borderColor: '#1d4ed8', // Royal Blue
          backgroundColor: gradient,
          borderWidth: 3,
          pointBackgroundColor: '#ffffff',
          pointBorderColor: '#1d4ed8',
          pointBorderWidth: 2,
          pointRadius: 5,
          pointHoverRadius: 7,
          fill: true,
          tension: 0.4 // Membuat garisnya melengkung halus, nggak kaku!
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0f172a',
            titleColor: '#ffffff',
            bodyColor: '#cbd5e1',
            padding: 12,
            cornerRadius: 8,
            displayColors: false
          }
        },
        scales: {
          x: { 
            grid: { display: false }, 
            ticks: { color: '#64748b', font: {family: 'DM Sans'} } 
          },
          y: { 
            beginAtZero: true, 
            grid: { color: '#e2e8f0', drawBorder: false }, 
            ticks: { color: '#64748b' } 
          }
        }
      }
    });
  }

});