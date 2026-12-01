/* ================================================================
   INVENTORYHUB — upload.js (Light Mode UI update)
   File upload UI: drag & drop, file badge, progress simulation
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Elements ────────────────────────────────────────────── */
  const dropZone   = document.getElementById('drop-zone');
  const fileInput  = document.getElementById('file-input');
  const fileBadge  = document.getElementById('file-badge');
  const fileNameEl = document.getElementById('file-name');
  const fileMetaEl = document.getElementById('file-meta');
  const clearBtn   = document.getElementById('clear-btn');
  const submitBtn  = document.getElementById('submit-btn');
  const btnLabel   = document.getElementById('btn-label');
  const uploadForm = document.getElementById('upload-form');
  const progressWrap = document.getElementById('progress-wrap');
  const progressFill = document.getElementById('progress-fill');
  const progressPct  = document.getElementById('progress-pct');

  /* ─── Drop zone click → open file dialog ─────────────────── */
  if (dropZone) {
    dropZone.addEventListener('click', () => fileInput.click());

    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
      const files = e.dataTransfer.files;
      if (files.length) {
        fileInput.files = files;
        handleFile(files[0]);
      }
    });
  }

  /* ─── File input change ───────────────────────────────────── */
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length) handleFile(e.target.files[0]);
    });
  }

  /* ─── Handle selected file ────────────────────────────────── */
  function handleFile(file) {
    const ext = file.name.split('.').pop().toLowerCase();

    if (!['csv','xlsx','xls'].includes(ext)) {
      showFlash('Format tidak didukung. Gunakan file CSV atau Excel (.xlsx).', 'error');
      return;
    }

    fileNameEl.textContent = file.name;
    const kb = (file.size / 1024).toFixed(1);
    const mb = (file.size / (1024*1024)).toFixed(2);
    fileMetaEl.textContent = file.size > 1024*1024
      ? `${mb} MB · ${ext.toUpperCase()}`
      : `${kb} KB · ${ext.toUpperCase()}`;

    fileBadge.style.display = 'flex';
    submitBtn.disabled = false;
    btnLabel.textContent = 'Proses Dataset Sekarang →';
  }

  /* ─── Clear button ────────────────────────────────────────── */
  if (clearBtn) {
    clearBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      fileInput.value = '';
      fileBadge.style.display = 'none';
      submitBtn.disabled = true;
      btnLabel.textContent = 'Pilih File Terlebih Dahulu';
      if (progressWrap) progressWrap.style.display = 'none';
    });
  }

  /* ─── Submit → progress simulation ───────────────────────── */
  if (uploadForm) {
    uploadForm.addEventListener('submit', () => {
      if (submitBtn.disabled) return;
      progressWrap.style.display = 'block';
      submitBtn.disabled = true;
      btnLabel.textContent = 'Menganalisis K-Means...';

      let width = 0;
      const interval = setInterval(() => {
        if (width >= 95) { clearInterval(interval); return; }
        width += Math.random() * 8 + 2;
        const w = Math.min(width, 95);
        progressFill.style.width = w + '%';
        progressPct.textContent  = Math.round(w) + '%';
      }, 220);
    });
  }

  /* ─── Flash message helper (runtime, not Django) ─────────── */
  function showFlash(msg, type) {
    const existing = document.querySelector('.flash-runtime');
    if (existing) existing.remove();

    const el = document.createElement('div');
    el.className = `flash-msg flash-${type} flash-runtime`;
    
    // Ikon SVG berbeda untuk Error vs Success
    const iconSvg = type === 'error' 
      ? `<circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>`
      : `<path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>`;

    el.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${iconSvg}</svg> ${msg}`;

    const content = document.querySelector('.page-content');
    if (content) content.insertBefore(el, content.firstChild);

    setTimeout(() => el.remove(), 4000);
  }

}); // end DOMContentLoaded