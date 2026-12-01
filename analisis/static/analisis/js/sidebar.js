/* ================================================================
   SUPPLYFLOW — sidebar.js  (shared, load on EVERY page)
   Sidebar toggle untuk mobile/tablet — FIXED VERSION FOR DASHBOARD
   ================================================================ */

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;
  // Disesuaikan menggunakan class 'active' sesuai CSS dashboard lu
  sidebar.classList.contains('active') ? closeSidebar() : openSidebar();
}

function openSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (!sidebar) return;
  
  sidebar.classList.add('active'); // Diubah dari 'open' ke 'active'
  if (overlay) { 
    overlay.classList.add('active'); 
    overlay.onclick = closeSidebar; 
  }
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (!sidebar) return;
  
  sidebar.classList.remove('active'); // Diubah dari 'open' ke 'active'
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

/* Close on resize to desktop */
window.addEventListener('resize', () => {
  if (window.innerWidth > 1024) closeSidebar();
});

/* Close when clicking a nav link on mobile */
document.querySelectorAll('.sidebar-nav-item').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 1024) closeSidebar();
  });
});

/* Fallback Date handling jika id currentDate dipakai di page lain */
const dateEl = document.getElementById('currentDate');
if (dateEl) {
  dateEl.textContent = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}