/* ══════════════════════════════════════
   KNS LUXURY RESTAURANT — SEARCH.JS
   Real-time Filtered Search Overlay
   ══════════════════════════════════════ */

'use strict';

(function initSearch() {
  const overlay     = document.getElementById('search-overlay');
  const searchInput = document.getElementById('search-input');
  const resultsEl   = document.getElementById('search-results');
  const searchClose = document.getElementById('search-close');
  const searchToggle = document.getElementById('search-toggle');
  const filterChips  = document.querySelectorAll('.filter-chip');

  if (!overlay || typeof ALL_ITEMS === 'undefined') return;

  let activeFilter = 'all';
  let query = '';

  /* ── Open / Close ── */
  function openSearch() {
    overlay.classList.add('visible');
    setTimeout(() => searchInput?.focus(), 100);
    renderResults();
  }

  function closeSearch() {
    overlay.classList.remove('visible');
    if (searchInput) searchInput.value = '';
    query = '';
    activeFilter = 'all';
    filterChips.forEach(c => c.classList.toggle('active', c.dataset.filter === 'all'));
    renderResults();
  }

  searchToggle?.addEventListener('click', openSearch);
  searchClose?.addEventListener('click', closeSearch);

  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeSearch();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
  });

  /* ── Filter Chips ── */
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      activeFilter = chip.dataset.filter;
      renderResults();
    });
  });

  /* ── Input ── */
  let debounceTimer;
  searchInput?.addEventListener('input', e => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      query = e.target.value.trim().toLowerCase();
      renderResults();
    }, 150);
  });

  /* ── Filter Logic ── */
  function getFilteredItems() {
    return ALL_ITEMS.filter(item => {
      // Filter chip
      if (activeFilter === 'veg'     && item.type    !== 'veg')      return false;
      if (activeFilter === 'non-veg' && item.type    !== 'non-veg')  return false;
      if (activeFilter === 'dessert' && item.category !== 'desserts') return false;
      if (activeFilter === 'drinks'  && item.category !== 'drinks')  return false;

      // Text search
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }

  /* ── Render Results ── */
  function renderResults() {
    if (!resultsEl) return;
    const items = getFilteredItems();
    resultsEl.innerHTML = '';

    if (items.length === 0) {
      resultsEl.innerHTML = `
        <div class="search-empty">
          <span>🍽️</span>
          <p>No dishes found${query ? ` for "<strong>${query}</strong>"` : ''}.</p>
          <small>Try a different search or filter.</small>
        </div>`;
      return;
    }

    items.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = 'search-card';
      card.style.animationDelay = (i * 0.04) + 's';

      const nameHTML = query
        ? item.name.replace(new RegExp(`(${escapeRegex(query)})`, 'gi'),
            '<mark style="background:rgba(201,168,76,0.3);color:var(--gold);border-radius:2px">$1</mark>')
        : item.name;

      card.innerHTML = `
        <div class="search-card-emoji">${item.emoji}</div>
        <div class="search-card-info">
          <div class="search-card-name">${nameHTML}</div>
          <div class="search-card-price">₹${item.price}</div>
        </div>
        <button class="search-add-btn" aria-label="Add ${item.name}" ${!item.available ? 'disabled style="opacity:0.4;cursor:not-allowed"' : ''}>+</button>
      `;

      const addBtn = card.querySelector('.search-add-btn');
      if (item.available) {
        addBtn.addEventListener('click', () => {
          window.KNS?.cartAdd?.(item);
          closeSearch();
          setTimeout(() => window.KNS?.openCart?.(), 300);
        });
      }

      resultsEl.appendChild(card);
    });
  }

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /* ── Initial empty render ── */
  renderResults();
})();
