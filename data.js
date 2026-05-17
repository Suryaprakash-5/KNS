/* ══════════════════════════════════════
   KNS LUXURY RESTAURANT — CART.JS
   Cart State, Drawer, Checkout, GPS
   ══════════════════════════════════════ */

'use strict';

(function initCart() {
  /* ── Local helpers ── */
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const state = {
    items: [],   // { id, name, emoji, price, qty }
    delivery: 'delivery',
    payment: 'upi',
    address: ''
  };

  /* ── DOM refs ── */
  const drawerEl     = document.getElementById('cart-drawer');
  const overlayEl    = document.getElementById('cart-overlay');
  const toggleBtn    = document.getElementById('cart-toggle');
  const closeBtn     = document.getElementById('cart-drawer-close');
  const countEl      = document.getElementById('cart-count');
  const itemsEl      = document.getElementById('cart-items');
  const emptyEl      = document.getElementById('cart-empty');
  const footerEl     = document.getElementById('cart-footer');
  const subtotalEl   = document.getElementById('cart-subtotal');
  const taxEl        = document.getElementById('cart-tax');
  const totalEl      = document.getElementById('cart-total');
  const checkoutBtn  = document.getElementById('checkout-btn');
  const successOverlay = document.getElementById('success-overlay');
  const successMsg     = document.getElementById('success-msg');
  const trackBtn       = document.getElementById('track-order-btn');

  /* ── GPS / PIN ── */
  const btnGPS       = document.getElementById('btn-gps');
  const btnPIN       = document.getElementById('btn-pin');
  const gpsSection   = document.getElementById('gps-section');
  const pinSection   = document.getElementById('pin-section');
  const detectBtn    = document.getElementById('detect-location');
  const detectedAddr = document.getElementById('detected-addr');
  const fetchPinBtn  = document.getElementById('fetch-pin');
  const pincodeInput = document.getElementById('pincode-input');
  const pinAddr      = document.getElementById('pin-addr');
  const addrSection  = document.getElementById('address-section');

  /* ── Delivery radios ── */
  document.querySelectorAll('input[name="delivery"]').forEach(r => {
    r.addEventListener('change', () => {
      state.delivery = r.value;
      if (addrSection) addrSection.style.display = r.value === 'delivery' ? '' : 'none';
      updateTotals();
    });
  });

  /* ── Payment radios ── */
  document.querySelectorAll('input[name="payment"]').forEach(r => {
    r.addEventListener('change', () => { state.payment = r.value; });
  });

  /* ── GPS toggle ── */
  btnGPS?.addEventListener('click', () => {
    btnGPS.classList.add('active');
    btnPIN?.classList.remove('active');
    if (gpsSection) gpsSection.style.display = '';
    if (pinSection) pinSection.style.display = 'none';
  });

  btnPIN?.addEventListener('click', () => {
    btnPIN.classList.add('active');
    btnGPS?.classList.remove('active');
    if (pinSection) pinSection.style.display = '';
    if (gpsSection) gpsSection.style.display = 'none';
  });

  detectBtn?.addEventListener('click', detectGPS);
  fetchPinBtn?.addEventListener('click', fetchByPIN);

  function detectGPS() {
    if (!navigator.geolocation) {
      if (detectedAddr) detectedAddr.textContent = 'Geolocation not supported.';
      return;
    }
    detectBtn.textContent = '📡 Detecting…';
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { latitude: lat, longitude: lng } = pos.coords;
        state.address = `GPS: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
        if (detectedAddr) detectedAddr.textContent = `📍 ${state.address}`;
        detectBtn.textContent = '✓ Location Detected';
        detectBtn.style.color = '#4ade80';
        window.KNS?.toast?.('📍 Location detected successfully!', 'success');
      },
      err => {
        if (detectedAddr) detectedAddr.textContent = 'Unable to fetch location.';
        detectBtn.textContent = '📍 Detect My Location';
        window.KNS?.toast?.('Location permission denied. Try PIN code.', 'error');
      },
      { timeout: 8000 }
    );
  }

  function fetchByPIN() {
    const pin = pincodeInput?.value.trim();
    if (!pin || pin.length !== 6 || isNaN(pin)) {
      window.KNS?.toast?.('Enter a valid 6-digit PIN code.', 'error');
      return;
    }
    if (pinAddr) pinAddr.textContent = '🔍 Fetching…';
    // Simulate PIN lookup (in production, call a real API)
    const mockAreas = {
      '500034': 'Banjara Hills, Hyderabad – 500034',
      '500001': 'Hyderabad GPO, Hyderabad – 500001',
      '110001': 'Connaught Place, New Delhi – 110001',
      '400001': 'Fort, Mumbai – 400001',
      '560001': 'Cubbon Park, Bengaluru – 560001'
    };
    setTimeout(() => {
      const area = mockAreas[pin] || `PIN Area – ${pin}`;
      state.address = area;
      if (pinAddr) pinAddr.textContent = `📍 ${area}`;
      window.KNS?.toast?.(`📍 Location set to ${area}`, 'success');
    }, 800);
  }

  /* ══ OPEN / CLOSE DRAWER ══ */
  function openDrawer()  {
    drawerEl?.classList.add('open');
    overlayEl?.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawerEl?.classList.remove('open');
    overlayEl?.classList.remove('visible');
    document.body.style.overflow = '';
  }

  toggleBtn?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  overlayEl?.addEventListener('click', closeDrawer);

  /* ══ CART STATE FUNCTIONS ══ */

  /** Add item, return new qty */
  function addItem(item) {
    const existing = state.items.find(i => i.id === item.id);
    if (existing) {
      existing.qty++;
    } else {
      state.items.push({ id: item.id, name: item.name, emoji: item.emoji, price: item.price, qty: 1 });
    }
    render();
    bumpCartIcon();
    window.KNS?.toast?.(`✓ ${item.name} added to cart`, 'success');
    return state.items.find(i => i.id === item.id)?.qty || 0;
  }

  /** Remove one from qty, return new qty (0 = removed) */
  function removeOne(id) {
    const idx = state.items.findIndex(i => i.id === id);
    if (idx === -1) return 0;
    state.items[idx].qty--;
    if (state.items[idx].qty <= 0) state.items.splice(idx, 1);
    render();
    return state.items.find(i => i.id === id)?.qty || 0;
  }

  /** Get qty of a specific item */
  function getQty(id) {
    return state.items.find(i => i.id === id)?.qty || 0;
  }

  /* ══ RENDER CART ══ */
  function render() {
    if (!itemsEl) return;

    // Remove existing cart item rows (keep the empty div)
    $$('.cart-item', itemsEl).forEach(el => el.remove());

    const total = state.items.reduce((s, i) => s + i.price * i.qty, 0);
    const isEmpty = state.items.length === 0;

    if (emptyEl) emptyEl.style.display = isEmpty ? '' : 'none';
    if (footerEl) footerEl.style.display = isEmpty ? 'none' : '';

    state.items.forEach(item => {
      const row = document.createElement('div');
      row.className = 'cart-item';
      row.dataset.id = item.id;
      row.innerHTML = `
        <div class="cart-item-emoji">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</div>
        </div>
        <div class="cart-item-actions">
          <div class="cart-qty">
            <button class="cq-btn cq-minus">−</button>
            <span class="cq-num">${item.qty}</span>
            <button class="cq-btn cq-plus">+</button>
          </div>
          <button class="cart-item-remove" title="Remove">✕</button>
        </div>
      `;

      const cqMinus  = row.querySelector('.cq-minus');
      const cqPlus   = row.querySelector('.cq-plus');
      const cqNum    = row.querySelector('.cq-num');
      const removeEl = row.querySelector('.cart-item-remove');

      cqMinus.addEventListener('click', () => {
        const newQty = removeOne(item.id);
        if (newQty === 0) {
          row.style.animation = 'itemSlide 0.3s reverse ease forwards';
          setTimeout(() => row.remove(), 300);
        } else {
          cqNum.textContent = newQty;
          updateTotals();
        }
        KNS.reRenderMenu?.();
      });

      cqPlus.addEventListener('click', () => {
        item.qty++;
        cqNum.textContent = item.qty;
        updateTotals();
        bumpCartIcon();
        KNS.reRenderMenu?.();
      });

      removeEl.addEventListener('click', () => {
        state.items = state.items.filter(i => i.id !== item.id);
        row.style.animation = 'itemSlide 0.3s reverse ease forwards';
        setTimeout(() => { row.remove(); render(); KNS.reRenderMenu?.(); }, 300);
        window.KNS?.toast?.(`Removed ${item.name}`, 'info');
      });

      // Insert before empty message
      itemsEl.insertBefore(row, emptyEl);
    });

    updateTotals();
    updateCartCount();
  }

  function updateTotals() {
    const subtotal  = state.items.reduce((s, i) => s + i.price * i.qty, 0);
    const delivFee  = state.delivery === 'delivery' && subtotal > 0 ? 49 : 0;
    const tax       = Math.round((subtotal + delivFee) * 0.05);
    const total     = subtotal + delivFee + tax;

    if (subtotalEl) subtotalEl.textContent = '₹' + subtotal;
    if (taxEl)      taxEl.textContent      = `₹${tax} (incl. ₹${delivFee} delivery)`;
    if (totalEl)    totalEl.textContent    = '₹' + total;
  }

  function updateCartCount() {
    const count = state.items.reduce((s, i) => s + i.qty, 0);
    if (countEl) countEl.textContent = count;
  }

  function bumpCartIcon() {
    if (!countEl) return;
    countEl.classList.remove('bump');
    void countEl.offsetWidth;
    countEl.classList.add('bump');
    setTimeout(() => countEl.classList.remove('bump'), 400);
  }

  /* ══ CHECKOUT ══ */
  checkoutBtn?.addEventListener('click', placeOrder);

  function placeOrder() {
    if (state.items.length === 0) {
      window.KNS?.toast?.('Your cart is empty!', 'error');
      return;
    }
    if (state.delivery === 'delivery' && !state.address) {
      window.KNS?.toast?.('Please set your delivery address.', 'error');
      return;
    }

    const orderId = 'KNS-' + Date.now().toString(36).toUpperCase();
    closeDrawer();

    // Show success overlay
    if (successOverlay) {
      const total = state.items.reduce((s, i) => s + i.price * i.qty, 0);
      if (successMsg) successMsg.textContent = `Order #${orderId} · ₹${total} · Payment via ${state.payment.toUpperCase()}`;
      successOverlay.style.display = 'flex';
      requestAnimationFrame(() => successOverlay.style.opacity = '1');
    }

    // Store order ID for tracking
    window._knsOrderId = orderId;

    // Confetti
    launchConfetti();

    // Clear cart
    state.items = [];
    render();
    KNS.reRenderMenu?.();
  }

  // Track button from success overlay
  trackBtn?.addEventListener('click', () => {
    if (successOverlay) {
      successOverlay.style.opacity = '0';
      setTimeout(() => { successOverlay.style.display = 'none'; }, 400);
    }
    window.KNS?.openTracking?.();
  });

  // Close success on backdrop click
  document.getElementById('success-overlay')?.addEventListener('click', function(e) {
    if (e.target === this) {
      this.style.opacity = '0';
      setTimeout(() => { this.style.display = 'none'; }, 400);
    }
  });

  /* ── Gold Confetti ── */
  function launchConfetti() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:fixed;inset:0;z-index:99999;pointer-events:none;';
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const pieces = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: -10,
      r: Math.random() * 8 + 3,
      dx: (Math.random() - 0.5) * 5,
      dy: Math.random() * 4 + 2,
      color: ['#C9A84C','#FFD700','#E8C96B','#A07830','#fff'][Math.floor(Math.random() * 5)],
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.2
    }));

    let frame = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x  += p.dx;
        p.y  += p.dy;
        p.dy += 0.08;
        p.rot += p.rotSpeed;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
        ctx.restore();
      });
      if (++frame < 200) requestAnimationFrame(draw);
      else canvas.remove();
    }
    draw();
  }

  /* ══ EXPOSE API ══ */
  window.KNS = window.KNS || {};
  KNS.cartAdd       = addItem;
  KNS.cartRemoveOne = removeOne;
  KNS.cartGetQty    = getQty;
  KNS.openCart      = openDrawer;

  /* Initial render (empty state) */
  render();
})();
