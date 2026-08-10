const views = {
    login:  { el: document.getElementById('view-login'),  features: document.getElementById('features-login') },
    signup: { el: document.getElementById('view-signup'), features: document.getElementById('features-signup') },
    forgot: { el: document.getElementById('view-forgot'), features: document.getElementById('features-forgot') },
  };

  function goTo(name){
    Object.entries(views).forEach(([key, v]) => {
      const isActive = key === name;
      v.el.classList.toggle('active', isActive);
      v.features.style.display = isActive ? 'flex' : 'none';
    });
  }

  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => goTo(btn.getAttribute('data-goto')));
  });

  // Password visibility toggles
  document.querySelectorAll('.toggle-visibility').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const input = document.getElementById(targetId);
      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      btn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
      btn.innerHTML = isHidden
        ? '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 3l18 18M10.6 10.6a3 3 0 004.24 4.24M9.9 5.1A11 11 0 0122.9 12S19 19 12 19c-1.4 0-2.7-.27-3.9-.75M6.5 6.6C3.7 8.3 1.1 12 1.1 12s1.9 3.4 5 5.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.7"/></svg>';
    });
  });

  // Role toggle (Student / Teacher)
  document.querySelectorAll('.role-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.role-btn').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
    });
  });

  // Prevent real submission (demo only)
  ['loginForm','signupForm','forgotForm'].forEach(id => {
    const form = document.getElementById(id);
    if (form) form.addEventListener('submit', e => e.preventDefault());
  });