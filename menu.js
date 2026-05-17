/* ══════════════════════════════════════
   KNS LUXURY RESTAURANT — GALLERY.JS
   Dynamic Gallery Grid Rendering
   ══════════════════════════════════════ */

'use strict';

(function initGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid || typeof GALLERY_DATA === 'undefined') return;

  GALLERY_DATA.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'gallery-item ' + (item.size || '');
    el.style.animationDelay = (i * 0.08) + 's';

    el.innerHTML = `
      <div class="gallery-emoji">${item.emoji}</div>
      <div class="gallery-overlay">
        <div class="gallery-label">
          ${item.label}
          <span>${item.sub}</span>
        </div>
      </div>
    `;

    // Tilt effect on hover
    el.addEventListener('mousemove', e => {
      const rect  = el.getBoundingClientRect();
      const cx    = (e.clientX - rect.left) / rect.width  - 0.5;
      const cy    = (e.clientY - rect.top)  / rect.height - 0.5;
      el.style.transform = `scale(1.03) rotateY(${cx * 8}deg) rotateX(${-cy * 6}deg)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
      el.style.transition = 'transform 0.5s ease';
    });

    el.addEventListener('mouseenter', () => {
      el.style.transition = 'transform 0.1s ease';
    });

    grid.appendChild(el);
  });

  // Scroll reveal for gallery items
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = '';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  grid.querySelectorAll('.gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'scale(0.95)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    io.observe(el);
  });
})();
