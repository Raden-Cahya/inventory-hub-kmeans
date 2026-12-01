/* ================================================================
   INVENTORYHUB — dashboard.js (LIGHT MODE K-MEANS)
   ================================================================ */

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

  // --- 2. PROGRESS BARS ANIMATION ---
  setTimeout(() => {
    document.querySelectorAll('.progress-fill').forEach(bar => {
      const qty = parseFloat(bar.dataset.qty) || 0;
      // Disesuaikan untuk data tahunan biar barnya bergerak proporsional
      const max = 5000; 
      bar.style.width = Math.min((qty / max) * 100, 100) + '%';
    });
  }, 400);

  // --- 3. BAR CHART (TOP 5 FAST MOVING) ---
  const barCanvas = document.getElementById('topFastChart');
  if (barCanvas) {
    // Sistem ngambil teks nama barang & jumlah terjual langsung dari tabel HTML
    const fastNames = Array.from(document.querySelectorAll('#fastTable .product-name')).map(el => el.textContent).slice(0,5);
    const fastQtys = Array.from(document.querySelectorAll('#fastTable .qty-neon')).map(el => parseFloat(el.textContent)).slice(0,5);

    // Ini kunci yang bikin error kemarin! Kita definisikan ulang pakai data asli.
    const labels = fastNames;
    const values = fastQtys;

    new Chart(barCanvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Terjual',
          data: values,
          backgroundColor: '#1d4ed8', // Royal Blue
          borderRadius: { topLeft: 6, topRight: 6 },
          barThickness: 36,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#475569', font: {family: 'DM Sans'} } },
          y: { grid: { color: '#e2e8f0', drawBorder: false }, ticks: { color: '#475569' } }
        }
      }
    });
  }

  // --- 4. DONUT CHART (K-MEANS DISTRIBUTION) ---
  const clusterCanvas = document.getElementById('clusterChart');
  if (clusterCanvas) {
    // Pakai || 0 agar kalau klasternya kosong (0) sistem tidak jadi error
    const fast = parseInt(clusterCanvas.dataset.fast) || 0;
    const slow = parseInt(clusterCanvas.dataset.slow) || 0;
    const dead = parseInt(clusterCanvas.dataset.dead) || 0;
    const total = fast + slow + dead || 1; // Hindari error pembagian 0
    const pct = v => Math.round((v / total) * 100);

    const clusterData = [
      { label: 'Fast Moving', value: fast, color: '#1d4ed8' }, // Blue
      { label: 'Slow Moving', value: slow, color: '#ea580c' }, // Orange
      { label: 'Dead Stock',  value: dead, color: '#dc2626' }  // Red
    ];

    new Chart(clusterCanvas.getContext('2d'), {
      type: 'doughnut',
      data: {
        labels: clusterData.map(d => d.label),
        datasets: [{
          data: clusterData.map(d => d.value),
          backgroundColor: clusterData.map(d => d.color),
          borderWidth: 0, hoverOffset: 4
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: '70%',
        plugins: { legend: { display: false } }
      }
    });

    // Custom Legend
    const legendEl = document.getElementById('clusterLegend');
    if (legendEl) {
      legendEl.innerHTML = clusterData.map(d => `
        <div class="dl-item">
          <span class="dl-dot" style="background:${d.color}"></span>
          <span class="dl-label">${d.label}</span>
          <span class="dl-pct">${pct(d.value)}%</span>
        </div>
      `).join('');
    }
  }

  // --- 5. TABLE FILTER TABS ---
  window.filterTable = function(cat, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#fullTable tr').forEach(row => {
      const rowCat = row.getAttribute('data-cat');
      row.style.display = (cat === 'all' || rowCat === cat) ? '' : 'none';
    });
  };

});