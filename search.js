/* ══════════════════════════════════════
   KNS LUXURY RESTAURANT — MAIN.JS
   Core Initialisation & Global Features
   ══════════════════════════════════════ */

'use strict';

/* ── Utility ── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ════════════════════════════
   1. LOADER
   ════════════════════════════ */
(function initLoader() {
  const loader = $('#loader');
  if (!loader) return;

  document.body.classList.add('loading');

  // Hide loader after animations complete (loader-fill is 1.8s + 0.5s delay = 2.3s)
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.classList.remove('loading');
  }, 2400);
})();

/* ════════════════════════════
   2. NAVBAR
   ════════════════════════════ */
(function initNavbar() {
  const navbar  = $('#navbar');
  const hamburger = $('#hamburger');
  const navLinks  = $('#nav-links');
  const links     = $$('.nav-link');

  if (!navbar) return;

  /* Scroll effect */
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hamburger toggle */
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks?.classList.toggle('open');
  });

  /* Active nav link on scroll */
  const sections = $$('section[id]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        links.forEach(l => {
          l.classList.toggle('active', l.dataset.section === id);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(s => io.observe(s));

  /* Close mobile nav on link click */
  links.forEach(l => l.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    navLinks?.classList.remove('open');
  }));
})();

/* ════════════════════════════
   3. HERO — PARTICLES
   ════════════════════════════ */
(function initParticles() {
  const container = $('#hero-particles');
  if (!container) return;

  const COUNT = 55;
  const goldColors = [
    'rgba(201,168,76,0.7)', 'rgba(232,201,107,0.5)',
    'rgba(255,215,0,0.4)',  'rgba(160,120,48,0.5)',
    'rgba(255,255,255,0.25)'
  ];

  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    const color = goldColors[Math.floor(Math.random() * goldColors.length)];
    const duration = Math.random() * 12 + 8;
    const delay    = Math.random() * 15;
    const left     = Math.random() * 100;
    Object.assign(p.style, {
      width: size + 'px',
      height: size + 'px',
      left: left + '%',
      background: color,
      animationDuration: duration + 's',
      animationDelay: delay + 's',
      boxShadow: `0 0 ${size * 2}px ${color}`
    });
    container.appendChild(p);
  }
})();

/* ════════════════════════════
   4. HERO — FLOATING DISHES
   ════════════════════════════ */
(function initFloatingDishes() {
  const container = $('#hero-dishes');
  if (!container || typeof HERO_DISHES === 'undefined') return;

  HERO_DISHES.forEach(d => {
    const el = document.createElement('div');
    el.className = 'float-dish';
    el.textContent = d.emoji;
    Object.assign(el.style, {
      left: d.x + '%',
      top:  d.y + '%',
      fontSize: (d.size * 3.5) + 'rem',
      animationDuration: d.duration + 's',
      animationDelay: d.delay + 's',
      opacity: '0.55'
    });
    container.appendChild(el);
  });
})();

/* ════════════════════════════
   5. MOUSE PARALLAX (Hero)
   ════════════════════════════ */
(function initParallax() {
  const hero = $('.hero');
  const dishes = $$('.float-dish');
  if (!hero) return;

  let mx = 0, my = 0, cx = 0, cy = 0;
  const ease = 0.04;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    mx = ((e.clientX - rect.left) / rect.width  - 0.5) * 30;
    my = ((e.clientY - rect.top)  / rect.height - 0.5) * 20;
  });

  (function loop() {
    cx += (mx - cx) * ease;
    cy += (my - cy) * ease;
    dishes.forEach((d, i) => {
      const factor = (i % 3 + 1) * 0.35;
      d.style.transform = `translate(${cx * factor}px, ${cy * factor}px)`;
    });
    requestAnimationFrame(loop);
  })();
})();

/* ════════════════════════════
   6. SCROLL REVEAL (IntersectionObserver)
   ════════════════════════════ */
(function initReveal() {
  const targets = $$('.feature-item, .about-inner, .contact-inner, .footer-inner > *');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.6s ease ${i * 0.07}s, transform 0.6s ease ${i * 0.07}s`;
    io.observe(el);
  });
})();

/* ════════════════════════════
   7. RIPPLE EFFECT (buttons)
   ════════════════════════════ */
document.addEventListener('click', e => {
  const btn = e.target.closest('.hero-btn, .checkout-btn, .menu-tab, .add-btn');
  if (!btn) return;
  const circle = document.createElement('span');
  const rect   = btn.getBoundingClientRect();
  const size   = Math.max(rect.width, rect.height) * 1.5;
  Object.assign(circle.style, {
    position: 'absolute',
    width:  size + 'px',
    height: size + 'px',
    left: (e.clientX - rect.left - size / 2) + 'px',
    top:  (e.clientY - rect.top  - size / 2) + 'px',
    background: 'rgba(255,255,255,0.15)',
    borderRadius: '50%',
    transform: 'scale(0)',
    animation: 'rippleAnim 0.55s ease forwards',
    pointerEvents: 'none'
  });
  if (getComputedStyle(btn).position === 'static') btn.style.position = 'relative';
  btn.style.overflow = 'hidden';
  btn.appendChild(circle);
  setTimeout(() => circle.remove(), 600);
});

/* Inject ripple keyframe once */
const rippleStyle = document.createElement('style');
rippleStyle.textContent = '@keyframes rippleAnim{to{transform:scale(1);opacity:0}}';
document.head.appendChild(rippleStyle);

/* ════════════════════════════
   8. NEWSLETTER
   ════════════════════════════ */
(function initNewsletter() {
  const btn   = $('#newsletter-btn');
  const input = $('#newsletter-email');
  if (!btn || !input) return;

  btn.addEventListener('click', () => {
    const val = input.value.trim();
    if (!val || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      KNS.toast('Please enter a valid email address.', 'error');
      return;
    }
    KNS.toast('🎉 Subscribed! Exclusive offers are on their way.', 'success');
    input.value = '';
  });
})();

/* ════════════════════════════
   9. RESERVATION FORM
   ════════════════════════════ */
(function initReservation() {
  const form = $('#reservation-form');
  if (!form) return;

  // Set minimum date to today
  const dateInput = $('#res-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name   = $('#res-name')?.value.trim();
    const phone  = $('#res-phone')?.value.trim();
    const date   = $('#res-date')?.value;
    const time   = $('#res-time')?.value;
    const guests = $('#res-guests')?.value;

    if (!name || !phone || !date || !time) {
      KNS.toast('Please fill in all required fields.', 'error');
      return;
    }

    // Show confirmation
    const btn = form.querySelector('[type="submit"]');
    btn.textContent = '✓ Reservation Confirmed!';
    btn.style.background = 'linear-gradient(135deg,#166534,#4ade80)';
    setTimeout(() => {
      btn.textContent = 'Confirm Reservation';
      btn.style.background = '';
      form.reset();
      if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
    }, 3000);

    KNS.toast(`🍽️ Table booked for ${name} — ${date} at ${time} · ${guests}`, 'success');
  });
})();

/* ════════════════════════════
   10. GLOBAL KNS NAMESPACE
   ════════════════════════════ */
window.KNS = window.KNS || {};

KNS.toast = function(msg, type = 'info') {
  const container = $('#toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.4s ease forwards';
    setTimeout(() => toast.remove(), 400);
  }, 3200);
};

/* ════════════════════════════
   11. SMOOTH ANCHOR SCROLL
   ════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

console.log('%cKNS LUXURY RESTAURANT', 'color:#C9A84C;font-size:18px;font-weight:700;letter-spacing:4px');
console.log('%cFine Dining Redefined — v2.0', 'color:#888;font-size:12px');
