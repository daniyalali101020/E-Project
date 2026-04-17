
document.addEventListener('DOMContentLoaded', () => {

  /* ---- PRELOADER ---*/
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 2200);
    document.body.style.overflow = 'hidden';
  }

  /*----- THEME TOGGLE --*/
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme  = localStorage.getItem('gg-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next    = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('gg-theme', next);
      updateThemeIcon(next);
    });
  }
  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
  }

  /* --- ANNOUNCEMENT BAR---*/
  const closeAnn = document.querySelector('.close-ann');
  const annBar   = document.querySelector('.announcement-bar');
  if (closeAnn && annBar) {
    closeAnn.addEventListener('click', () => {
      annBar.style.display = 'none';
    });
  }

  /*---- SEARCH BAR--*/
  const searchToggle = document.getElementById('search-toggle');
  const searchWrap   = document.getElementById('search-bar-wrap');
  const searchClose  = document.getElementById('search-close');
  const searchInput  = document.getElementById('search-input');

  function openSearch() {
    searchWrap.classList.add('open');
    setTimeout(() => searchInput && searchInput.focus(), 300);
  }
  function closeSearch() { searchWrap.classList.remove('open'); }

  if (searchToggle) searchToggle.addEventListener('click', openSearch);
  if (searchClose)  searchClose.addEventListener('click', closeSearch);
  if (searchWrap)   searchWrap.addEventListener('click', (e) => { if (e.target === searchWrap) closeSearch(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeSearch(); closeSidebars(); } });

  /* ----  MINI CART SIDEBAR ---- */
  const cartToggle  = document.getElementById('cart-toggle');
  const cartSidebar = document.getElementById('cart-sidebar');
  const cartClose   = document.getElementById('cart-close');
  const sidebarOverlay = document.getElementById('sidebar-overlay');

  let cartItems = JSON.parse(localStorage.getItem('gg-cart') || '[]');
  renderCart();

  function openCart() {
    cartSidebar && cartSidebar.classList.add('open');
    sidebarOverlay && sidebarOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeSidebars() {
    cartSidebar && cartSidebar.classList.remove('open');
    sidebarOverlay && sidebarOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (cartToggle)   cartToggle.addEventListener('click', openCart);
  if (cartClose)    cartClose.addEventListener('click', closeSidebars);
  if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebars);

  window.addToCart = function(name, price, brand, img) {
    const existing = cartItems.find(i => i.name === name);
    if (existing) { existing.qty++; }
    else { cartItems.push({ name, price, brand, img: img || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=60', qty: 1 }); }
    localStorage.setItem('gg-cart', JSON.stringify(cartItems));
    renderCart();
    showToast(`<i class="fas fa-bag-shopping"></i> ${name} added to cart`);
    openCart();
  };

  function renderCart() {
    const body  = document.getElementById('cart-body');
    const total = document.getElementById('cart-total-val');
    const badge = document.getElementById('cart-badge');
    if (!body) return;

    const count = cartItems.reduce((s, i) => s + i.qty, 0);
    const sum   = cartItems.reduce((s, i) => s + (parseFloat(i.price) * i.qty), 0);

    if (badge) badge.textContent = count > 0 ? count : '';
    if (badge) badge.style.display = count > 0 ? 'flex' : 'none';
    if (total) total.textContent = `$${sum.toFixed(2)}`;

    if (cartItems.length === 0) {
      body.innerHTML = `<div class="cart-empty"><i class="fas fa-bag-shopping"></i><p>Your cart is empty</p><a href="brands.html" class="btn btn-outline btn-sm mt-16">Start Shopping</a></div>`;
      return;
    }

    body.innerHTML = cartItems.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=60'">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${item.brand} · Qty: ${item.qty}</p>
          <div style="display:flex;gap:12px;margin-top:8px;">
            <button class="btn-wishlist" style="background:none;border:none;font-size:0.75rem;cursor:pointer;color:var(--accent-dark);" onclick="changeQty(${idx}, -1)"><i class="fas fa-minus"></i></button>
            <button class="btn-wishlist" style="background:none;border:none;font-size:0.75rem;cursor:pointer;color:var(--accent-dark);" onclick="changeQty(${idx}, 1)"><i class="fas fa-plus"></i></button>
            <button style="background:none;border:none;font-size:0.75rem;cursor:pointer;color:#e05a5a;" onclick="removeFromCart(${idx})"><i class="fas fa-trash"></i></button>
          </div>
        </div>
        <div class="cart-item-price">$${(parseFloat(item.price) * item.qty).toFixed(2)}</div>
      </div>
    `).join('');
  }

  window.changeQty = function(idx, delta) {
    cartItems[idx].qty += delta;
    if (cartItems[idx].qty <= 0) cartItems.splice(idx, 1);
    localStorage.setItem('gg-cart', JSON.stringify(cartItems));
    renderCart();
  };
  window.removeFromCart = function(idx) {
    cartItems.splice(idx, 1);
    localStorage.setItem('gg-cart', JSON.stringify(cartItems));
    renderCart();
    showToast('<i class="fas fa-trash"></i> Item removed');
  };

  /* ----  LOGIN MODAL ---- */
  const loginToggle = document.getElementById('login-toggle');
  const loginModal  = document.getElementById('login-modal');
  const loginClose  = document.getElementById('login-modal-close');
  const tabBtns     = document.querySelectorAll('.tab-btn');
  const tabPanels   = document.querySelectorAll('.tab-panel');

  function openLogin() { loginModal && loginModal.classList.add('open'); }
  function closeLogin() { loginModal && loginModal.classList.remove('open'); }

  if (loginToggle) loginToggle.addEventListener('click', openLogin);
  if (loginClose)  loginClose.addEventListener('click', closeLogin);
  if (loginModal)  loginModal.addEventListener('click', (e) => { if (e.target === loginModal) closeLogin(); });

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById('tab-' + btn.dataset.tab);
      if (panel) panel.classList.add('active');
    });
  });

  /*---  DISCOUNT POPUP ---*/
  const discountPopup   = document.getElementById('discount-popup');
  const discountClose   = document.getElementById('discount-close');
  const discountNoThanks = document.getElementById('no-thanks');

  if (discountPopup && !sessionStorage.getItem('gg-popup-shown')) {
    setTimeout(() => {
      discountPopup.classList.add('open');
      sessionStorage.setItem('gg-popup-shown', '1');
    }, 2800);
  }

  function closeDiscount() { discountPopup && discountPopup.classList.remove('open'); }
  if (discountClose)    discountClose.addEventListener('click', closeDiscount);
  if (discountNoThanks) discountNoThanks.addEventListener('click', closeDiscount);
  if (discountPopup)    discountPopup.addEventListener('click', (e) => { if (e.target === discountPopup) closeDiscount(); });

  const discountCode = document.getElementById('discount-code');
  if (discountCode) {
    discountCode.addEventListener('click', () => {
      navigator.clipboard.writeText('GRACIOUS20').then(() => {
        showToast('<i class="fas fa-copy"></i> Code GRACIOUS20 copied!');
        closeDiscount();
      });
    });
  }

  /* ----- MOBILE NAV --- */
  const hamburger   = document.getElementById('hamburger');
  const mobileNav   = document.getElementById('mobile-nav');
  const mobileClose = document.getElementById('mobile-nav-close');

  if (hamburger) hamburger.addEventListener('click', () => { mobileNav && mobileNav.classList.add('open'); });
  if (mobileClose) mobileClose.addEventListener('click', () => { mobileNav && mobileNav.classList.remove('open'); });

  /* --- SCROLL REVEAL ----*/
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(el => revealObs.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /*----  BACK TO TOP  -----*/
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('show', window.scrollY > 400);
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ---- PRODUCT FILTER PILLS ----*/
  const filterPills = document.querySelectorAll('.filter-pill');
  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;
      document.querySelectorAll('[data-category]').forEach(card => {
        card.style.display = (!filter || filter === 'all' || card.dataset.category === filter) ? '' : 'none';
      });
    });
  });

  /* ---- PRODUCT DETAIL GALLERY ----*/
  const galleryThumbs = document.querySelectorAll('.gallery-thumb');
  const galleryMain   = document.getElementById('gallery-main-img');
  galleryThumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      galleryThumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      if (galleryMain) galleryMain.src = thumb.dataset.src;
    });
  });

  /* ---- SIZE SELECTOR ----*/
  document.querySelectorAll('.size-btn').forEach(btn => {
    if (!btn.classList.contains('disabled')) {
      btn.addEventListener('click', () => {
        btn.closest('.size-options').querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    }
  });

  /* ---- COLOR SELECTOR -----*/
  document.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      dot.closest('.color-options').querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });

  /* ---- QTY SELECTOR ---- */
  const qtyVal = document.getElementById('qty-val');
  document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!qtyVal) return;
      let val = parseInt(qtyVal.textContent);
      if (btn.dataset.action === 'plus') val = Math.min(val + 1, 99);
      if (btn.dataset.action === 'minus') val = Math.max(val - 1, 1);
      qtyVal.textContent = val;
    });
  });

  /* ----- PRODUCT TABS ----*/
  document.querySelectorAll('.tab-nav button').forEach(btn => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.product-tabs');
      if (!parent) return;
      parent.querySelectorAll('.tab-nav button').forEach(b => b.classList.remove('active'));
      parent.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const tc = parent.querySelector('#' + btn.dataset.tab);
      if (tc) tc.classList.add('active');
    });
  });

  /*---- TOAST -----*/
  window.showToast = function(html) {
    const container = document.getElementById('toast-container') || (() => {
      const c = document.createElement('div');
      c.id = 'toast-container';
      c.className = 'toast-container';
      document.body.appendChild(c);
      return c;
    })();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = html;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  };

  /* ---- NEWSLETTER FORM -----*/
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('<i class="fas fa-envelope"></i> Subscribed! Welcome to GG family.');
      newsletterForm.reset();
    });
  }

          
          

  

  /* ---- NAVBAR SCROLL EFFECT ---*/
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.style.borderBottomColor = window.scrollY > 50 ? 'var(--border)' : 'transparent';
    });
  }

});
