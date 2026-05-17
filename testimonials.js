/* ══════════════════════════════════════
   KNS LUXURY RESTAURANT — MENU.JS
   Menu Rendering & Category Tabs
   ══════════════════════════════════════ */

'use strict';

(function initMenu() {
  const grid     = document.getElementById('menu-grid');
  const tabsWrap = document.getElementById('menu-tabs');
  if (!grid || !tabsWrap || typeof MENU_DATA === 'undefined') return;

  let currentCategory = 'starters';
  let animFrame;

  /* ── Render cards for a category ── */
  function renderCards(category) {
    const items = MENU_DATA[category] || [];
    grid.innerHTML = '';

    items.forEach((item, idx) => {
      const card = buildCard(item, idx);
      grid.appendChild(card);
    });
  }

  /* ── Build a single menu card ── */
  function buildCard(item, idx) {
    const card = document.createElement('div');
    card.className = 'menu-card';
    card.style.animationDelay = (idx * 0.07) + 's';
    card.dataset.id = item.id;

    const origPriceHTML = item.origPrice
      ? `<span class="orig-price">₹${item.origPrice}</span>` : '';

    const tagsHTML = buildBadges(item);
    const isUnavailable = !item.available;

    const inCart   = window.KNS?.cartGetQty?.(item.id) || 0;
    const ctaHTML  = buildCTA(item, inCart);

    card.innerHTML = `
      <div class="card-img">
        <div class="card-emoji">${item.emoji}</div>
        <div class="card-badges">
          <span class="badge badge-${item.type === 'veg' ? 'veg' : 'non-veg'}">
            ${item.type === 'veg' ? '🌿 Veg' : '🍖 Non-Veg'}
          </span>
          ${tagsHTML}
        </div>
        <div class="avail-dot ${item.available ? 'available' : 'unavailable'}" title="${item.available ? 'Available' : 'Unavailable'}"></div>
        ${isUnavailable ? '<div class="sold-out-overlay">Sold Out</div>' : ''}
      </div>
      <div class="card-body">
        <div class="card-top">
          <span class="card-name">${item.name}</span>
          <span class="card-rating">⭐ ${item.rating}</span>
        </div>
        <p class="card-desc">${item.desc}</p>
        <div class="card-footer">
          <div class="card-price">₹${item.price}${origPriceHTML}</div>
          ${ctaHTML}
        </div>
      </div>
    `;

    /* Events */
    if (item.available) {
      const addBtn  = card.querySelector('.add-btn');
      const qtyCtrl = card.querySelector('.qty-ctrl');
      const minusBtn= card.querySelector('.qty-minus');
      const plusBtn = card.querySelector('.qty-plus');
      const qtyNum  = card.querySelector('.qty-num');

      addBtn?.addEventListener('click', () => {
        showPrepAnimation(item, () => {
          KNS.cartAdd(item);
          // Switch button to qty ctrl
          addBtn.style.display = 'none';
          qtyCtrl && (qtyCtrl.style.display = 'flex');
          if (qtyNum) qtyNum.textContent = '1';
        });
      });

      minusBtn?.addEventListener('click', () => {
        const newQty = KNS.cartRemoveOne(item.id);
        if (newQty <= 0) {
          qtyCtrl && (qtyCtrl.style.display = 'none');
          addBtn && (addBtn.style.display = '');
        } else {
          if (qtyNum) qtyNum.textContent = newQty;
        }
      });

      plusBtn?.addEventListener('click', () => {
        const newQty = KNS.cartAdd(item);
        if (qtyNum) qtyNum.textContent = newQty;
      });
    }

    return card;
  }

  /* ── Build CTA (Add button or qty control) ── */
  function buildCTA(item, inCart) {
    if (!item.available) {
      return `<button class="add-btn" disabled>Unavailable</button>`;
    }
    const qtyStyle = inCart > 0 ? '' : 'display:none';
    return `
      <button class="add-btn" ${!item.available ? 'disabled' : ''}>+ Add</button>
      <div class="qty-ctrl" style="${qtyStyle}">
        <button class="qty-btn qty-minus">−</button>
        <span class="qty-num">${inCart}</span>
        <button class="qty-btn qty-plus">+</button>
      </div>`;
  }

  /* ── Build badge HTML for tags ── */
  function buildBadges(item) {
    return (item.tags || []).map(tag => {
      const map = {
        bestseller: ['badge-bestseller', '🏆 Best'],
        new:        ['badge-new',        '✨ New'],
        spicy:      ['badge-spicy',      '🌶 Spicy']
      };
      const [cls, label] = map[tag] || ['badge-new', tag];
      return `<span class="badge ${cls}">${label}</span>`;
    }).join('');
  }

  /* ── Preparation animation modal ── */
  function showPrepAnimation(item, onDone) {
    const modal = document.createElement('div');
    modal.className = 'prep-modal-overlay';
    modal.innerHTML = `
      <div class="prep-modal">
        <div class="prep-emoji">${item.emoji}</div>
        <div class="prep-icon">👨‍🍳</div>
        <p class="prep-status">Preparing your order…</p>
        <div class="prep-bar-wrap">
          <div class="prep-bar-fill"></div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    requestAnimationFrame(() => modal.classList.add('visible'));

    const fill = modal.querySelector('.prep-bar-fill');
    const status = modal.querySelector('.prep-status');
    const msgs = ['Heating the pan…', 'Adding secret spices…', 'Plating beautifully…', 'Done! ✓'];
    let i = 0;
    const msgInterval = setInterval(() => {
      if (i < msgs.length) status.textContent = msgs[i++];
    }, 400);

    // Animate fill
    setTimeout(() => { fill.style.width = '100%'; }, 50);

    // Close after animation
    setTimeout(() => {
      clearInterval(msgInterval);
      modal.classList.remove('visible');
      setTimeout(() => {
        modal.remove();
        onDone();
      }, 350);
    }, 1800);
  }

  /* ── Tab switching ── */
  const tabs = tabsWrap.querySelectorAll('.menu-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.category;
      renderCards(currentCategory);
    });
  });

  /* ── Expose re-render for cart updates ── */
  window.KNS = window.KNS || {};
  KNS.reRenderMenu = () => renderCards(currentCategory);

  /* ── Initial render ── */
  renderCards(currentCategory);

  /* ── Inject sold-out overlay style ── */
  const style = document.createElement('style');
  style.textContent = `
    .sold-out-overlay {
      position: absolute; inset: 0;
      background: rgba(0,0,0,0.65);
      display: flex; align-items: center; justify-content: center;
      font-size: 0.85rem; font-weight: 700; letter-spacing: 0.12em;
      text-transform: uppercase; color: rgba(255,255,255,0.5);
      backdrop-filter: blur(2px);
    }
    /* ── Prep Modal ── */
    .prep-modal-overlay {
      position: fixed; inset: 0; z-index: 8000;
      background: rgba(0,0,0,0.82); backdrop-filter: blur(8px);
      display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.3s ease; pointer-events: all;
    }
    .prep-modal-overlay.visible { opacity: 1; }
    .prep-modal {
      background: var(--black-2); border: 1px solid var(--gold-dark);
      border-radius: 24px; padding: 2.5rem 3rem; text-align: center;
      min-width: 280px; box-shadow: 0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(201,168,76,0.15);
      animation: modalPop 0.4s cubic-bezier(0.34,1.56,0.64,1);
    }
    .prep-emoji { font-size: 3.5rem; margin-bottom: 0.5rem; animation: prepBounce 0.6s ease infinite alternate; }
    .prep-icon { font-size: 2rem; margin-bottom: 1rem; }
    @keyframes prepBounce { to { transform: translateY(-8px) scale(1.08); } }
    .prep-status { font-size: 0.9rem; color: var(--white-70); margin-bottom: 1.5rem; min-height: 1.4em; }
    .prep-bar-wrap {
      height: 4px; background: var(--white-10); border-radius: 2px; overflow: hidden;
    }
    .prep-bar-fill {
      height: 100%; width: 0; background: linear-gradient(90deg,var(--gold-dark),var(--gold));
      border-radius: 2px; transition: width 1.6s cubic-bezier(0.4,0,0.2,1);
    }
  `;
  document.head.appendChild(style);
})();
