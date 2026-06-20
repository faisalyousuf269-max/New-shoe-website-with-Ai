/* ============================================
   LUXE — Premium Footwear
   Vanilla JavaScript Application
   ============================================ */

(function () {
  'use strict';

  /* ---------- Product Data ---------- */
  const PRODUCTS = [
    { id: 1, name: 'Aero Phantom', category: 'Running', price: 289, oldPrice: 349, rating: 4.9, reviews: 312, badge: 'Best Seller', images: ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Engineered with AeroFoam midsole and breathable knit upper. The Phantom delivers responsive cushioning for elite runners.', colors: ['#1a1a24', '#c8a45c', '#00d4ff'] },
    { id: 2, name: 'Velocity Pro', category: 'Running', price: 329, oldPrice: null, rating: 4.8, reviews: 198, badge: 'New', images: ['https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Carbon-plate technology meets feather-light design. Race-day performance, elevated.', colors: ['#e74c3c', '#1a1a24'] },
    { id: 3, name: 'Stratos Runner', category: 'Running', price: 249, oldPrice: 299, rating: 4.7, reviews: 421, badge: null, images: ['https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Daily trainer with propulsive energy return and adaptive fit system.', colors: ['#2ecc71', '#1a1a24'] },
    { id: 4, name: 'Lumina Lifestyle', category: 'Lifestyle', price: 199, oldPrice: null, rating: 4.6, reviews: 267, badge: null, images: ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Street-ready silhouette with premium leather and subtle reflective detailing.', colors: ['#c8a45c', '#1a1a24'] },
    { id: 5, name: 'Noble Court', category: 'Lifestyle', price: 359, oldPrice: 399, rating: 4.9, reviews: 156, badge: 'Premium', images: ['https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Hand-stitched Italian leather meets a cushioned cork footbed. Everyday luxury, redefined.', colors: ['#1a1a24', '#c8a45c'] },
    { id: 6, name: 'Urban Drift', category: 'Lifestyle', price: 179, oldPrice: 219, rating: 4.5, reviews: 389, badge: null, images: ['https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Slip-on comfort with a modern minimalist profile. Perfect for the city.', colors: ['#f39c12', '#1a1a24'] },
    { id: 7, name: 'Apex Hoops', category: 'Basketball', price: 379, oldPrice: null, rating: 4.9, reviews: 234, badge: 'New', images: ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'High-top support with zoom Air cushioning. Built for the court, designed for the streets.', colors: ['#e74c3c', '#1a1a24'] },
    { id: 8, name: 'Slam Dunk Elite', category: 'Basketball', price: 299, oldPrice: 349, rating: 4.7, reviews: 178, badge: null, images: ['https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Locked-in fit with impact-absorbing heel. Dominate every possession.', colors: ['#00d4ff', '#1a1a24'] },
    { id: 9, name: 'Court Master', category: 'Basketball', price: 259, oldPrice: null, rating: 4.6, reviews: 145, badge: null, images: ['https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/1639729-pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Lightweight performance with multidirectional traction pattern.', colors: ['#2ecc71', '#1a1a24'] },
    { id: 10, name: 'Forge Trainer', category: 'Training', price: 169, oldPrice: 209, rating: 4.7, reviews: 312, badge: null, images: ['https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Versatile cross-trainer with stable base and breathable upper.', colors: ['#c8a45c', '#1a1a24'] },
    { id: 11, name: 'Pulse Cross', category: 'Training', price: 189, oldPrice: null, rating: 4.8, reviews: 201, badge: 'New', images: ['https://images.pexels.com/photos/1639729/pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Agile and responsive for HIIT, lifting, and everything between.', colors: ['#e74c3c', '#1a1a24'] },
    { id: 12, name: 'Titan Lift', category: 'Training', price: 219, oldPrice: 259, rating: 4.9, reviews: 167, badge: 'Premium', images: ['https://images.pexels.com/photos/1456706/pexels-photo-1456706.jpeg?auto=compress&cs=tinysrgb&w=800', 'https://images.pexels.com/photos/1639729-pexels-photo-1639729.jpeg?auto=compress&cs=tinysrgb&w=800'], desc: 'Zero-drop platform with metatarsal support for serious lifters.', colors: ['#1a1a24', '#c8a45c'] },
  ];

  const REVIEWS = [
    { author: 'Alex M.', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=80', rating: 5, text: 'Absolutely the best shoes I have ever owned. Worth every cent.' },
    { author: 'Jordan T.', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=80', rating: 5, text: 'Comfortable, stylish, and durable. The quality is unmatched.' },
    { author: 'Sam R.', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=80', rating: 4, text: 'Great shoe, runs slightly small. Size up half a size.' },
  ];

  /* ---------- State ---------- */
  const state = {
    cart: JSON.parse(localStorage.getItem('luxe_cart') || '[]'),
    wishlist: JSON.parse(localStorage.getItem('luxe_wishlist') || '[]'),
    currentProduct: null,
    filter: 'all',
    search: '',
    sort: 'featured',
    testimonialIndex: 0,
  };

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- Init ---------- */
  function init() {
    setupLoader();
    setupCursor();
    setupNavbar();
    setupTheme();
    setupCart();
    setupSearch();
    setupNavigation();
    setupHero();
    setupParticles();
    setupReveal();
    setupCounters();
    setupTestimonials();
    setupFAQ();
    setupQuickView();
    setupBackToTop();
    setupScrollProgress();
    setupNewsletter();
    setupContactForm();
    renderFeatured();
    renderCollection();
    setupProductCards3D();
    setupCategoryLinks();
    updateCartUI();
    updateWishlistUI();
    renderProductPage(state.currentProduct || PRODUCTS[0]);
  }

  /* ---------- Loader ---------- */
  function setupLoader() {
    window.addEventListener('load', () => {
      setTimeout(() => $('#loader').classList.add('hidden'), 1400);
    });
  }

  /* ---------- Custom Cursor ---------- */
  function setupCursor() {
    const cursor = $('#cursor');
    const dot = $('#cursorDot');
    if (!cursor || !dot) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function animate() {
      cursorX += (mouseX - cursorX) * 0.18;
      cursorY += (mouseY - cursorY) * 0.18;
      cursor.style.left = cursorX + 'px';
      cursor.style.top = cursorY + 'px';
      requestAnimationFrame(animate);
    }
    animate();

    delegate(document, 'mouseenter', 'a, button, .product-card, .filter-chip, input, select, textarea, .nav-link, .icon-btn', () => cursor.classList.add('hover'));
    delegate(document, 'mouseleave', 'a, button, .product-card, .filter-chip, input, select, textarea, .nav-link, .icon-btn', () => cursor.classList.remove('hover'));
  }

  /* ---------- Navbar ---------- */
  function setupNavbar() {
    const navbar = $('#navbar');
    const burger = $('#burger');
    const navLinks = $('#navLinks');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 60) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }, { passive: true });

    burger.addEventListener('click', () => {
      burger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
  }

  /* ---------- Theme Toggle ---------- */
  function setupTheme() {
    const toggle = $('#themeToggle');
    const saved = localStorage.getItem('luxe_theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);

    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('luxe_theme', next);
    });
  }

  /* ---------- Cart ---------- */
  function setupCart() {
    const sidebar = $('#cartSidebar');
    const overlay = $('#overlay');
    const toggleBtn = $('#cartToggle');
    const closeBtn = $('#cartClose');
    const checkout = $('#checkoutBtn');

    const openCart = () => { sidebar.classList.add('open'); overlay.classList.add('active'); };
    const closeCart = () => { sidebar.classList.remove('open'); overlay.classList.remove('active'); };

    toggleBtn.addEventListener('click', openCart);
    closeBtn.addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);
    checkout.addEventListener('click', () => {
      if (state.cart.length === 0) { notify('Your cart is empty'); return; }
      notify('Order placed successfully!');
      state.cart = [];
      saveCart();
      updateCartUI();
      closeCart();
    });

    delegate($('#cartItems'), 'click', '.cart-item__qty button', (e) => {
      const id = parseInt(e.target.closest('.cart-item').dataset.id);
      const delta = e.target.dataset.action === 'plus' ? 1 : -1;
      changeQty(id, delta);
    });
    delegate($('#cartItems'), 'click', '.cart-item__remove', (e) => {
      const id = parseInt(e.target.closest('.cart-item').dataset.id);
      removeFromCart(id);
    });
  }

  function addToCart(productId) {
    const existing = state.cart.find(i => i.id === productId);
    if (existing) existing.qty++;
    else state.cart.push({ id: productId, qty: 1 });
    saveCart();
    updateCartUI();
    const product = PRODUCTS.find(p => p.id === productId);
    notify(`${product.name} added to cart`);
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter(i => i.id !== productId);
    saveCart();
    updateCartUI();
  }

  function changeQty(productId, delta) {
    const item = state.cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter(i => i.id !== productId);
    saveCart();
    updateCartUI();
  }

  function saveCart() { localStorage.setItem('luxe_cart', JSON.stringify(state.cart)); }

  function updateCartUI() {
    const count = state.cart.reduce((s, i) => s + i.qty, 0);
    const badge = $('#cartCount');
    badge.textContent = count;
    badge.classList.toggle('show', count > 0);

    const items = $('#cartItems');
    if (state.cart.length === 0) {
      items.innerHTML = '<p class="cart-sidebar__empty">Your cart is empty</p>';
    } else {
      items.innerHTML = state.cart.map(item => {
        const p = PRODUCTS.find(pr => pr.id === item.id);
        return `
          <div class="cart-item" data-id="${p.id}">
            <img class="cart-item__img" src="${p.images[0]}" alt="${p.name}" />
            <div class="cart-item__info">
              <h4>${p.name}</h4>
              <span>$${p.price.toFixed(2)}</span>
              <div class="cart-item__qty">
                <button data-action="minus">-</button>
                <span>${item.qty}</span>
                <button data-action="plus">+</button>
              </div>
              <button class="cart-item__remove">Remove</button>
            </div>
          </div>`;
      }).join('');
    }

    const total = state.cart.reduce((s, i) => {
      const p = PRODUCTS.find(pr => pr.id === i.id);
      return s + p.price * i.qty;
    }, 0);
    $('#cartTotal').textContent = '$' + total.toFixed(2);
  }

  /* ---------- Wishlist ---------- */
  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx > -1) { state.wishlist.splice(idx, 1); notify('Removed from wishlist'); }
    else { state.wishlist.push(productId); notify('Added to wishlist'); }
    localStorage.setItem('luxe_wishlist', JSON.stringify(state.wishlist));
    updateWishlistUI();
    $$('.product-card__wishlist').forEach(btn => {
      const id = parseInt(btn.dataset.id);
      btn.classList.toggle('active', state.wishlist.includes(id));
    });
  }

  function updateWishlistUI() {
    const badge = $('#wishlistCount');
    badge.textContent = state.wishlist.length;
    badge.classList.toggle('show', state.wishlist.length > 0);
  }

  $('#wishlistToggle') && $('#wishlistToggle').addEventListener('click', () => {
    if (state.wishlist.length === 0) { notify('Your wishlist is empty'); return; }
    notify(`${state.wishlist.length} item(s) in your wishlist`);
  });

  /* ---------- Search ---------- */
  function setupSearch() {
    const overlay = $('#searchOverlay');
    const input = $('#searchInput');
    const results = $('#searchResults');

    $('#searchToggle').addEventListener('click', () => { overlay.classList.add('active'); setTimeout(() => input.focus(), 100); });
    $('#searchClose').addEventListener('click', () => overlay.classList.remove('active'));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('active'); });

    input.addEventListener('input', () => {
      const q = input.value.toLowerCase().trim();
      if (!q) { results.innerHTML = ''; return; }
      const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
      results.innerHTML = matches.length === 0
        ? '<p style="color:var(--text-3);padding:20px;">No results found</p>'
        : matches.map(p => `
          <div class="search-result-item" data-id="${p.id}">
            <img src="${p.images[0]}" alt="${p.name}" />
            <div><strong>${p.name}</strong><span>$${p.price} · ${p.category}</span></div>
          </div>`).join('');
    });

    delegate(results, 'click', '.search-result-item', (e) => {
      const id = parseInt(e.target.closest('.search-result-item').dataset.id);
      overlay.classList.remove('active');
      input.value = '';
      results.innerHTML = '';
      navigateTo('product', id);
    });
  }

  /* ---------- Navigation / Page Transitions ---------- */
  function setupNavigation() {
    delegate(document, 'click', '[data-link]', (e) => {
      const href = e.currentTarget.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      const pageId = href.substring(1).split('-')[0];
      navigateTo(pageId === 'product' ? 'product' : pageId);
    });
  }

  function navigateTo(pageId, productId) {
    const transition = $('#pageTransition');
    transition.classList.add('active');

    setTimeout(() => {
      $$('.page').forEach(p => p.classList.remove('page--active'));
      const target = $('#' + pageId);
      if (target) target.classList.add('page--active');

      $$('.nav-link').forEach(l => l.classList.remove('active'));
      const navMap = { home: 'home', collection: 'collection', product: 'product', about: 'about', contact: 'contact' };
      const activeLink = $(`.nav-link[href="#${navMap[pageId]}"]`);
      if (activeLink) activeLink.classList.add('active');

      if (productId) renderProductPage(productId);
      else if (pageId === 'product') renderProductPage(state.currentProduct || PRODUCTS[0]);

      window.scrollTo(0, 0);
      $('#burger').classList.remove('active');
      $('#navLinks').classList.remove('open');

      requestReveal();

      setTimeout(() => transition.classList.remove('active'), 100);
    }, 500);
  }

  /* ---------- Hero ---------- */
  function setupHero() {
    const showcase = $('#heroShowcase');
    const shoe = $('#heroShoe');
    if (!showcase || !shoe) return;

    showcase.addEventListener('mousemove', (e) => {
      const rect = showcase.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      shoe.style.transform = `rotateY(${x * 30}deg) rotateX(${-y * 20}deg) translateY(${-20 - y * 10}px)`;
    });
    showcase.addEventListener('mouseleave', () => {
      shoe.style.transform = '';
    });
  }

  /* ---------- Particles ---------- */
  function setupParticles() {
    const canvas = $('#particles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let w, h;

    function resize() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      const count = Math.min(80, Math.floor(w / 18));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 2 + 0.5,
        o: Math.random() * 0.5 + 0.1,
      }));
    }
    resize();
    window.addEventListener('resize', resize);

    function draw() {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200, 164, 92, ${p.o})`;
        ctx.fill();
      });
      // connect nearby
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(200, 164, 92, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }
    draw();
  }

  /* ---------- Reveal on Scroll ---------- */
  function setupReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    requestReveal();
  }

  function requestReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    $$('.reveal, .reveal-text').forEach(el => {
      el.classList.remove('visible');
      observer.observe(el);
    });
  }

  /* ---------- Counters ---------- */
  function setupCounters() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    $$('[data-count]').forEach(el => observer.observe(el));
  }

  function animateCount(el) {
    const target = parseInt(el.dataset.count);
    const duration = 2000;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Testimonials ---------- */
  function setupTestimonials() {
    const testimonials = $$('.testimonial');
    const dotsContainer = $('#testimonialDots');
    if (!testimonials.length || !dotsContainer) return;

    dotsContainer.innerHTML = testimonials.map((_, i) => `<span class="testimonials__dot${i === 0 ? ' active' : ''}" data-i="${i}"></span>`).join('');

    const dots = $$('.testimonials__dot');
    function show(i) {
      testimonials.forEach((t, idx) => t.classList.toggle('active', idx === i));
      dots.forEach((d, idx) => d.classList.toggle('active', idx === i));
      state.testimonialIndex = i;
    }

    dots.forEach(d => d.addEventListener('click', () => show(parseInt(d.dataset.i))));

    setInterval(() => {
      show((state.testimonialIndex + 1) % testimonials.length);
    }, 5000);
  }

  /* ---------- FAQ ---------- */
  function setupFAQ() {
    $$('.faq__q').forEach(q => {
      q.addEventListener('click', () => {
        const item = q.closest('.faq__item');
        const open = item.classList.contains('open');
        $$('.faq__item').forEach(i => i.classList.remove('open'));
        if (!open) item.classList.add('open');
      });
    });
  }

  /* ---------- Render Products ---------- */
  function renderFeatured() {
    const grid = $('#featuredGrid');
    if (!grid) return;
    grid.innerHTML = PRODUCTS.slice(0, 4).map(p => productCardHTML(p)).join('');
    bindProductCardEvents(grid);
  }

  function renderCollection() {
    const grid = $('#collectionGrid');
    if (!grid) return;

    let list = [...PRODUCTS];
    if (state.filter !== 'all') list = list.filter(p => p.category === state.filter);
    if (state.search) list = list.filter(p => p.name.toLowerCase().includes(state.search.toLowerCase()));
    if (state.sort === 'price-low') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-high') list.sort((a, b) => b.price - a.price);
    else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating);

    $('#resultsCount').textContent = `${list.length} product${list.length !== 1 ? 's' : ''}`;
    grid.innerHTML = list.map(p => productCardHTML(p)).join('');
    bindProductCardEvents(grid);

    grid.querySelectorAll('.product-card').forEach(card => {
      requestAnimationFrame(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      });
    });

    const searchInput = $('#collectionSearch');
    const sortSelect = $('#sortSelect');
    const filters = $$('.filter-chip');

    searchInput.oninput = () => { state.search = searchInput.value; renderCollection(); };
    sortSelect.onchange = () => { state.sort = sortSelect.value; renderCollection(); };
    filters.forEach(f => f.addEventListener('click', () => {
      filters.forEach(x => x.classList.remove('active'));
      f.classList.add('active');
      state.filter = f.dataset.filter;
      renderCollection();
    }));
  }

  function productCardHTML(p) {
    const isWishlisted = state.wishlist.includes(p.id);
    const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
    return `
      <div class="product-card" data-id="${p.id}">
        <div class="product-card__media">
          ${p.badge ? `<span class="product-card__badge ${p.badge === 'New' ? 'badge--new' : ''}">${p.badge}</span>` : ''}
          <button class="product-card__wishlist ${isWishlisted ? 'active' : ''}" data-id="${p.id}" aria-label="Wishlist">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <img src="${p.images[0]}" alt="${p.name}" loading="lazy" />
          <div class="product-card__overlay-actions">
            <button class="product-card__btn product-card__btn--view" data-action="quickview" data-id="${p.id}">Quick View</button>
            <button class="product-card__btn product-card__btn--cart" data-action="add" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
        <div class="product-card__body">
          <span class="product-card__category">${p.category}</span>
          <h3 class="product-card__name">${p.name}</h3>
          <div class="product-card__rating">
            <span class="product-card__stars">${stars}</span>
            <span>${p.rating} (${p.reviews})</span>
          </div>
          <div class="product-card__price">
            <span class="product-card__price-now">$${p.price}</span>
            ${p.oldPrice ? `<span class="product-card__price-old">$${p.oldPrice}</span>` : ''}
          </div>
        </div>
      </div>`;
  }

  function bindProductCardEvents(grid) {
    grid.querySelectorAll('.product-card__wishlist').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(parseInt(btn.dataset.id));
      });
    });
    grid.querySelectorAll('[data-action="add"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(parseInt(btn.dataset.id));
      });
    });
    grid.querySelectorAll('[data-action="quickview"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openQuickView(parseInt(btn.dataset.id));
      });
    });
    grid.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.id);
        renderProductPage(id);
        navigateTo('product', id);
      });
    });
  }

  /* ---------- Category Links ---------- */
  function setupCategoryLinks() {
    $$('.category-card').forEach(card => {
      card.addEventListener('click', (e) => {
        const cat = card.dataset.category;
        if (cat) {
          state.filter = cat;
          $$('.filter-chip').forEach(f => f.classList.toggle('active', f.dataset.filter === cat));
        }
      });
    });
  }

  /* ---------- 3D Card Tilt ---------- */
  function setupProductCards3D() {
    delegate(document, 'mousemove', '.product-card', (e) => {
      const card = e.target.closest('.product-card');
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
    });
    delegate(document, 'mouseleave', '.product-card', (e) => {
      e.target.closest('.product-card').style.transform = '';
    });
  }

  /* ---------- Quick View ---------- */
  function setupQuickView() {
    const qv = $('#quickview');
    $('#quickviewClose').addEventListener('click', () => qv.classList.remove('active'));
  }

  function openQuickView(id) {
    const p = PRODUCTS.find(pr => pr.id === id);
    if (!p) return;
    const modal = $('#quickviewModal');
    modal.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:30px;">
        <div><img src="${p.images[0]}" alt="${p.name}" style="width:100%;border-radius:16px;" /></div>
        <div>
          <span class="product-card__category">${p.category}</span>
          <h2 style="font-family:var(--font-display);font-size:2rem;margin:8px 0;">${p.name}</h2>
          <div class="product-card__rating" style="margin-bottom:16px;"><span class="product-card__stars">${'★'.repeat(Math.round(p.rating))}</span><span>${p.rating} (${p.reviews})</span></div>
          <div class="product-card__price" style="margin-bottom:16px;"><span class="product-card__price-now">$${p.price}</span>${p.oldPrice ? `<span class="product-card__price-old">$${p.oldPrice}</span>` : ''}</div>
          <p style="color:var(--text-2);margin-bottom:24px;">${p.desc}</p>
          <button class="btn btn--primary" id="qvAdd" data-id="${p.id}">Add to Cart</button>
          <button class="btn btn--ghost" id="qvFull" data-id="${p.id}" style="margin-top:8px;">View Details</button>
        </div>
      </div>`;
    $('#quickview').classList.add('active');
    $('#qvAdd').addEventListener('click', () => { addToCart(p.id); $('#quickview').classList.remove('active'); });
    $('#qvFull').addEventListener('click', () => { $('#quickview').classList.remove('active'); renderProductPage(p.id); navigateTo('product', p.id); });
  }

  /* ---------- Product Details Page ---------- */
  function renderProductPage(id) {
    const p = typeof id === 'object' ? id : PRODUCTS.find(pr => pr.id === id) || PRODUCTS[0];
    if (p.id) state.currentProduct = p.id;
    const page = $('#productPage');
    if (!page) return;

    const related = PRODUCTS.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);

    page.innerHTML = `
      <p class="breadcrumb"><a href="#home" data-link>Home</a> / <a href="#collection" data-link>Collection</a> / ${p.name}</p>
      <div class="product-detail">
        <div class="product-gallery">
          <div class="product-gallery__main" id="galleryMain">
            <img src="${p.images[0]}" alt="${p.name}" id="mainImg" />
          </div>
          <div class="product-gallery__thumbs">
            ${p.images.map((img, i) => `<div class="product-gallery__thumb${i === 0 ? ' active' : ''}" data-img="${img}"><img src="${img}" alt="thumb" /></div>`).join('')}
          </div>
        </div>
        <div class="product-info">
          <span class="product-info__category">${p.category}</span>
          <h1 class="product-info__title">${p.name}</h1>
          <div class="product-info__meta">
            <span class="product-info__rating">${'★'.repeat(Math.round(p.rating))}</span>
            <span class="product-info__reviews">${p.rating} · ${p.reviews} reviews</span>
          </div>
          <div class="product-info__price">
            <span class="product-info__price-now">$${p.price}</span>
            ${p.oldPrice ? `<span class="product-info__price-old">$${p.oldPrice}</span>` : ''}
          </div>
          <p class="product-info__desc">${p.desc}</p>
          <div class="product-info__divider"></div>
          <p class="product-info__label">Select Size</p>
          <div class="size-selector">
            ${[7,7.5,8,8.5,9,9.5,10,10.5,11].map(s => `<button class="size-option" data-size="${s}">${s}</button>`).join('')}
          </div>
          <p class="product-info__label">Select Color</p>
          <div class="color-selector">
            ${p.colors.map((c, i) => `<button class="color-option${i === 0 ? ' active' : ''}" data-color="${c}" style="background:${c}"></button>`).join('')}
          </div>
          <div class="product-info__actions">
            <div class="qty-control">
              <button id="qtyMinus">-</button>
              <span id="qtyVal">1</span>
              <button id="qtyPlus">+</button>
            </div>
            <button class="btn btn--primary" id="detailAdd" style="flex:1;">Add to Cart</button>
          </div>
        </div>
      </div>

      <div class="product-tabs">
        <div class="product-tabs__nav">
          <button class="product-tabs__btn active" data-tab="desc">Description</button>
          <button class="product-tabs__btn" data-tab="specs">Specifications</button>
          <button class="product-tabs__btn" data-tab="reviews">Reviews</button>
        </div>
        <div class="product-tabs__panel active" data-panel="desc">
          <p style="color:var(--text-2);line-height:1.8;">${p.desc} Every pair is hand-finished in our Milanese atelier, using ethically-sourced premium materials and our proprietary AeroFoam cushioning technology. Designed to last, built to perform.</p>
        </div>
        <div class="product-tabs__panel" data-panel="specs">
          <div class="specs">
            <div><strong>Material</strong>Premium Leather</div>
            <div><strong>Sole</strong>AeroFoam</div>
            <div><strong>Weight</strong>280g</div>
            <div><strong>Drop</strong>8mm</div>
            <div><strong>Usage</strong>Multi-surface</div>
            <div><strong>Warranty</strong>2 Years</div>
          </div>
        </div>
        <div class="product-tabs__panel" data-panel="reviews">
          ${REVIEWS.map(r => `
            <div class="review">
              <div class="review__head">
                <div class="review__author">
                  <img src="${r.avatar}" alt="${r.author}" />
                  <div><strong>${r.author}</strong><span>Verified Buyer</span></div>
                </div>
                <span class="review__rating">${'★'.repeat(r.rating)}</span>
              </div>
              <p style="color:var(--text-2);">${r.text}</p>
            </div>`).join('')}
        </div>
      </div>

      ${related.length ? `
        <div style="margin-top:80px;">
          <div class="section__head"><span class="section__eyebrow">You May Also Like</span><h2 class="section__title">Related Products</h2></div>
          <div class="product-grid" id="relatedGrid">${related.map(rp => productCardHTML(rp)).join('')}</div>
        </div>` : ''}
    `;

    // Gallery thumbs
    page.querySelectorAll('.product-gallery__thumb').forEach(t => {
      t.addEventListener('click', () => {
        page.querySelectorAll('.product-gallery__thumb').forEach(x => x.classList.remove('active'));
        t.classList.add('active');
        $('#mainImg').src = t.dataset.img;
      });
    });
    // Size
    page.querySelectorAll('.size-option').forEach(s => {
      s.addEventListener('click', () => {
        page.querySelectorAll('.size-option').forEach(x => x.classList.remove('active'));
        s.classList.add('active');
      });
    });
    // Color
    page.querySelectorAll('.color-option').forEach(c => {
      c.addEventListener('click', () => {
        page.querySelectorAll('.color-option').forEach(x => x.classList.remove('active'));
        c.classList.add('active');
      });
    });
    // Qty
    let qty = 1;
    $('#qtyMinus').addEventListener('click', () => { if (qty > 1) qty--; $('#qtyVal').textContent = qty; });
    $('#qtyPlus').addEventListener('click', () => { qty++; $('#qtyVal').textContent = qty; });
    // Add
    $('#detailAdd').addEventListener('click', () => {
      for (let i = 0; i < qty; i++) addToCart(p.id);
    });
    // Tabs
    page.querySelectorAll('.product-tabs__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        page.querySelectorAll('.product-tabs__btn').forEach(b => b.classList.remove('active'));
        page.querySelectorAll('.product-tabs__panel').forEach(pn => pn.classList.remove('active'));
        btn.classList.add('active');
        page.querySelector(`[data-panel="${btn.dataset.tab}"]`).classList.add('active');
      });
    });
    // Related
    const relGrid = $('#relatedGrid');
    if (relGrid) {
      relGrid.querySelectorAll('[data-action="add"]').forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); addToCart(parseInt(btn.dataset.id)); }));
      relGrid.querySelectorAll('.product-card__wishlist').forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); toggleWishlist(parseInt(btn.dataset.id)); }));
      relGrid.querySelectorAll('[data-action="quickview"]').forEach(btn => btn.addEventListener('click', (e) => { e.stopPropagation(); openQuickView(parseInt(btn.dataset.id)); }));
      relGrid.querySelectorAll('.product-card').forEach(card => card.addEventListener('click', () => { renderProductPage(parseInt(card.dataset.id)); window.scrollTo(0,0); }));
    }
    requestReveal();
  }

  /* ---------- Back to Top & Scroll Progress ---------- */
  function setupBackToTop() {
    const btn = $('#backToTop');
    const progress = $('#scrollProgress');
    window.addEventListener('scroll', () => {
      const sc = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      btn.classList.toggle('show', sc > 600);
      progress.style.width = (sc / max * 100) + '%';
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  function setupScrollProgress() { /* handled in setupBackToTop */ }

  /* ---------- Newsletter ---------- */
  function setupNewsletter() {
    const form = $('#newsletterForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input').value;
      if (email) {
        notify('Welcome to the LUXE Circle!');
        form.reset();
      }
    });
  }

  /* ---------- Contact Form ---------- */
  function setupContactForm() {
    const form = $('#contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      ['cName', 'cEmail', 'cSubject', 'cMessage'].forEach(id => {
        const input = $('#' + id);
        const err = form.querySelector(`.form-error[data-for="${id}"]`);
        const group = input.closest('.form-group');
        if (!input.value.trim()) {
          group.classList.add('error');
          err.textContent = 'This field is required';
          valid = false;
        } else if (id === 'cEmail' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
          group.classList.add('error');
          err.textContent = 'Please enter a valid email';
          valid = false;
        } else {
          group.classList.remove('error');
          err.textContent = '';
        }
      });
      if (valid) {
        notify('Message sent! We will be in touch.');
        form.reset();
      }
    });
    // Clear error on input
    form.querySelectorAll('input, textarea').forEach(input => {
      input.addEventListener('input', () => {
        const group = input.closest('.form-group');
        group.classList.remove('error');
        group.querySelector('.form-error').textContent = '';
      });
    });
  }

  /* ---------- Notification ---------- */
  let notifyTimer;
  function notify(text) {
    const n = $('#notification');
    $('#notificationText').textContent = text;
    n.classList.add('show');
    clearTimeout(notifyTimer);
    notifyTimer = setTimeout(() => n.classList.remove('show'), 3000);
  }

  /* ---------- Event Delegation Helper ---------- */
  function delegate(root, event, selector, handler) {
    root.addEventListener(event, (e) => {
      const target = e.target.closest(selector);
      if (target) handler(e);
    });
  }

  /* ---------- Boot ---------- */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
