// Interactivity: nav toggle, smooth scroll, copy email, contact form, and image modal
document.addEventListener('DOMContentLoaded', function () {
  // year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.style.display === 'flex' || siteNav.style.display === 'block';
      siteNav.style.display = isOpen ? 'none' : 'flex';
      siteNav.style.flexDirection = 'column';
    });
  }

  // smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
        // close mobile nav after click
        if (window.innerWidth <= 640 && siteNav) siteNav.style.display = 'none';
      }
    });
  });

  // copy email button
  const copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = copyBtn.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = 'Copied!';
        setTimeout(()=> copyBtn.textContent = text, 1500);
      } catch (err) {
        console.warn('Copy failed', err);
      }
    });
  }

  // simple contact form handling (no network) — shows a success message
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (form && status) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if (!name || !email || !message) {
        status.textContent = 'Please complete all fields.';
        status.className = 'muted';
        return;
      }
      // simulate send
      status.textContent = 'Sending…';
      setTimeout(()=>{
        status.textContent = 'Thanks — your message has been recorded locally. (Replace with real backend)';
        status.className = 'muted-small';
        form.reset();
      }, 700);
    });
  }

  // image modal for projects
  const modal = document.getElementById('modal');
  const modalImage = document.getElementById('modal-image');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const closeBtn = modal ? modal.querySelector('.close-btn') : null;

  function openModal(src, title, desc) {
    if (!modal) return;
    modalImage.src = src;
    modalImage.alt = title || 'Project image';
    modalTitle.textContent = title || '';
    modalDesc.textContent = desc || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    // trap focus to close button for simplicity
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalImage.src = '';
    modalTitle.textContent = '';
    modalDesc.textContent = '';
  }

  // attach to project links
  document.querySelectorAll('.project-link').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const src = btn.dataset.image;
      const title = btn.dataset.title;
      const desc = btn.dataset.desc;
      openModal(src, title, desc);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) modal.addEventListener('click', (e)=>{ if (e.target === modal) closeModal(); });
  // keyboard handling
  document.addEventListener('keydown', (e)=>{
    if (e.key === 'Escape') closeModal();
  });
});
