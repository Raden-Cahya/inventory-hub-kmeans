/* ================================================================
   INVENTORYHUB — login.js
   Password toggle, submit state, & Light Mode color integration
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── 1. Toggle password visibility ──────────────────────── */
  const togglePw = document.getElementById('togglePw');
  const pwInput  = document.getElementById('id_password');
  const eyeIcon  = document.getElementById('eyeIcon');

  const EYE_OPEN   = `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>`;
  const EYE_CLOSED = `<path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>`;

  if (togglePw && pwInput && eyeIcon) {
    togglePw.addEventListener('click', () => {
      const hidden = pwInput.type === 'password';
      pwInput.type     = hidden ? 'text' : 'password';
      eyeIcon.innerHTML = hidden ? EYE_CLOSED : EYE_OPEN;
      togglePw.setAttribute('aria-label', hidden ? 'Sembunyikan password' : 'Tampilkan password');
    });
  }

  /* ─── 2. Loading state on submit ─────────────────────────── */
  const form      = document.getElementById('loginForm');
  const submitBtn = document.getElementById('submitBtn');
  const btnLabel  = document.getElementById('btnLabel');

  if (form && submitBtn) {
    form.addEventListener('submit', () => {
      submitBtn.classList.add('loading');
      if (btnLabel) btnLabel.textContent = 'Menautkan data…';
    });
  }

  /* ─── 3. Auto-focus username field ───────────────────────── */
  const usernameInput = document.getElementById('id_username');
  if (usernameInput && !usernameInput.value) {
    usernameInput.focus();
  }

  /* ─── 4. Highlight input icon on focus ───────────────────── */
  document.querySelectorAll('.input-wrap input').forEach(input => {
    input.addEventListener('focus', () => {
      input.closest('.input-wrap')?.querySelector('.input-icon')
           ?.style.setProperty('color', 'var(--primary)'); // Menggunakan Royal Blue
    });
    input.addEventListener('blur', () => {
      input.closest('.input-wrap')?.querySelector('.input-icon')
           ?.style.setProperty('color', '#94a3b8');
    });
  });

});