/* ══════════════════════════════════════
   KNS LUXURY RESTAURANT — ANIMATIONS.JS
   Advanced Ambient Animations & Canvas FX
   ══════════════════════════════════════ */

'use strict';

/* ════════════════════════════
   1. AMBIENT LIGHT BEAMS (Hero BG)
   ════════════════════════════ */
(function initAmbientBeams() {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = `
    position: absolute; inset: 0; z-index: 0;
    pointer-events: none; opacity: 0.35;
  `;
  hero.querySelector('.hero-bg')?.prepend(canvas);

  let W, H, ctx, beams;
  function resize() {
    W = canvas.width  = hero.offsetWidth;
    H = canvas.height = hero.offsetHeight;
    initBeams();
  }

  function initBeams() {
    beams = Array.from({ length: 6 }, (_, i) => ({
      x: (i + 0.5) * (W / 6) + (Math.random() - 0.5) * 80,
      y: 0,
      angle: (Math.random() - 0.5) * 0.6 + Math.PI / 2,
      width: Math.random() * 120 + 60,
      speed: Math.random() * 0.003 + 0.001,
      phase: Math.random() * Math.PI * 2,
      color: i % 2 === 0
        ? `rgba(201,168,76,${Math.random() * 0.08 + 0.04})`
        : `rgba(255,215,0,${Math.random() * 0.05 + 0.02})`
    }));
  }

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    t += 0.01;

    beams.forEach(b => {
      b.x += Math.sin(t * b.speed * 20 + b.phase) * 0.5;
      const grad = ctx.createLinearGradient(b.x, 0, b.x, H);
      grad.addColorStop(0, b.color);
      grad.addColorStop(0.4, b.color.replace(/[\d.]+\)$/, '0.02)'));
      grad.addColorStop(1, 'transparent');

      ctx.save();
      ctx.translate(b.x, 0);
      ctx.rotate(b.angle - Math.PI / 2);
      ctx.fillStyle = grad;
      ctx.filter = `blur(${b.width * 0.4}px)`;
      ctx.fillRect(-b.width / 2, 0, b.width, H * 1.5);
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }

  ctx = canvas.getContext('2d');
  resize();
  draw();
  window.addEventListener('resize', resize, { passive: true });
})();

/* ════════════════════════════
   2. COUNTER ANIMATION (Stats)
   ════════════════════════════ */
(function initCounters() {
  const stats = document.querySelectorAll('.hero-stat strong');
  if (!stats.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const text   = e.target.textContent;
      const suffix = text.replace(/[\d,]/g, '');
      const target = parseInt(text.replace(/\D/g, ''));
      if (!target) return;

      let current = 0;
      const step  = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        e.target.textContent = current.toLocaleString() + suffix;
        if (current >= target) clearInterval(timer);
      }, 25);
    });
  }, { threshold: 0.5 });

  stats.forEach(s => io.observe(s));
})();

/* ════════════════════════════
   3. GOLD SHIMMER SCAN (Cards)
   ════════════════════════════ */
(function initShimmerEffect() {
  // Inject a shimmer scan animation on menu card hover via CSS
  const style = document.createElement('style');
  style.textContent = `
    .menu-card::after {
      content: '';
      position: absolute;
      top: 0; left: -80%;
      width: 60%; height: 100%;
      background: linear-gradient(
        105deg,
        transparent 30%,
        rgba(201,168,76,0.08) 50%,
        transparent 70%
      );
      transform: skewX(-15deg);
      transition: none;
      pointer-events: none;
      z-index: 10;
    }
    .menu-card:hover::after {
      left: 140%;
      transition: left 0.6s ease;
    }
  `;
  document.head.appendChild(style);
})();

/* ════════════════════════════
   4. MAGNETIC BUTTON EFFECT
   ════════════════════════════ */
(function initMagneticButtons() {
  const buttons = document.querySelectorAll('.hero-btn, .nav-reserve-btn');
  const STRENGTH = 0.35;

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) * STRENGTH;
      const dy   = (e.clientY - cy) * STRENGTH;
      btn.style.transform = `translate(${dx}px, ${dy}px) translateY(-2px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
      setTimeout(() => { btn.style.transition = ''; }, 400);
    });
  });
})();

/* ════════════════════════════
   5. MOUSE GLOW CURSOR TRAIL
   ════════════════════════════ */
(function initCursorGlow() {
  const glow = document.createElement('div');
  Object.assign(glow.style, {
    position: 'fixed',
    width: '320px', height: '320px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: '0',
    transform: 'translate(-50%,-50%)',
    transition: 'opacity 0.4s ease',
    left: '-500px', top: '-500px'
  });
  document.body.appendChild(glow);

  let mx = -500, my = -500, cx = -500, cy = -500;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  (function loop() {
    cx += (mx - cx) * 0.06;
    cy += (my - cy) * 0.06;
    glow.style.left = cx + 'px';
    glow.style.top  = cy + 'px';
    requestAnimationFrame(loop);
  })();
})();

/* ════════════════════════════
   6. STAGGERED SECTION REVEALS
   ════════════════════════════ */
(function initSectionReveals() {
  const selectors = [
    '.section-badge', '.section-title', '.section-sub',
    '.menu-tab', '.feature-item', '.value-item',
    '.contact-detail-item', '.footer-brand', '.footer-links',
    '.footer-newsletter'
  ];

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity    = '1';
        e.target.style.transform  = 'translateY(0)';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      if (el.style.opacity === '') {  // avoid double-setting
        el.style.opacity   = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.55s ease ${i * 0.06}s, transform 0.55s ease ${i * 0.06}s`;
        io.observe(el);
      }
    });
  });
})();

/* ════════════════════════════
   7. FLOATING AMBIENT ORBS (Body BG)
   ════════════════════════════ */
(function initAmbientOrbs() {
  const style = document.createElement('style');
  style.textContent = `
    body::before, body::after {
      content: '';
      position: fixed;
      border-radius: 50%;
      pointer-events: none;
      z-index: -1;
      filter: blur(80px);
    }
    body::before {
      width: 600px; height: 600px;
      background: rgba(201,168,76,0.04);
      top: -100px; right: -100px;
      animation: orbDrift1 18s ease-in-out infinite alternate;
    }
    body::after {
      width: 500px; height: 500px;
      background: rgba(201,168,76,0.03);
      bottom: -100px; left: -100px;
      animation: orbDrift2 22s ease-in-out infinite alternate;
    }
    @keyframes orbDrift1 {
      from { transform: translate(0,0) scale(1); }
      to   { transform: translate(-80px, 60px) scale(1.2); }
    }
    @keyframes orbDrift2 {
      from { transform: translate(0,0) scale(1); }
      to   { transform: translate(60px, -80px) scale(1.15); }
    }
  `;
  document.head.appendChild(style);
})();
