  /* ---- HEADER SCROLL ---- */
  window.addEventListener('scroll', () => {
    document.getElementById('header').classList.toggle('scrolled', window.scrollY > 40);
  });

  /* ---- HAMBURGER ---- */
  document.getElementById('hamburger').addEventListener('click', function () {
    this.classList.toggle('active');
    document.getElementById('nav').classList.toggle('open');
  });

  /* ==================== SLIDER ==================== */
  let current = 0;
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.sdot');
  let autoplay;

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }
  function nextSlide() { goTo(current + 1); resetAutoplay(); }
  function prevSlide() { goTo(current - 1); resetAutoplay(); }
  function resetAutoplay() {
    clearInterval(autoplay);
    autoplay = setInterval(() => goTo(current + 1), 5000);
  }
  autoplay = setInterval(() => goTo(current + 1), 5000);

  /* ==================== PANIER ==================== */
  const PRODUCTS = {
    f1: { title: 'Nettoyant visage',        price: 99,   img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6YB9nZ3eErCQ1Bb0rGfqyNifVpi8WnpKPdg&s' },
    f2: { title: 'Gommage exfoliant',       price: 30,   img: 'https://www.seskimya.com/storage/images/1/product/img_scrub-exfolIatIng-150-ml-for-face-and-body-936.jpg' },
    f3: { title: 'Masque visage',           price: 25,   img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJiYyNcrHu9wiGZ2zRzyDh6KjxFv-he9j-YQ&s' },
    f4: { title: 'Retinol',                 price: 120,  img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIFbzA9uKmo6dAKUjq6pa0EXtNegD0NKEW7g&s' },
    f5: { title: 'Écran solaire',           price: 150,  img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTK3LJH5UCoElGbXl_t4Ve43ULon_e0pd7fow&s' },
    f6: { title: 'Crème hydratante',        price: 130,  img: 'https://floraison.bio/cdn/shop/files/Floraison_Creme_Hydra_Soft.jpg?v=1775053253&width=1280' },
    h1: { title: 'Shampooing',              price: 200,  img: 'https://lepetitolivier.fr/cdn/shop/files/1008388-le-petit-olivier-shampooing-creme-soin-nutrition-olive-karite-argan-produit.jpg?v=1698003271&width=1080' },
    h2: { title: 'Après-shampooing',        price: 79,   img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjAw29F8xp_tKIbbN34iL6X7C3FanyQdY57w&s' },
    h3: { title: 'Masque Capillaire',       price: 50,   img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTW5RDm_rcruK2qiOUz0yjIeeIUQ-PYqnhQ7w&s' },
    h4: { title: 'Huile Capillaire',        price: 250,  img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-0hr0VkRM9OfZcMut-uSx_951CqLsllyPmg&s' },
    h5: { title: 'Sérum cheveux',           price: 90,   img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYuf2yLjIsB8sEL16PHqz19ZNm77-cUJXVtg&s' },
    h6: { title: 'Fixateur coiffant',       price: 100,  img: 'https://cosmetique.tn/21639-thickbox_default/facilitateur-de-brushing-1000-ml-k-reine.jpg' },
    p1: { title: 'Miss Dior EDP',           price: 1300, img: 'https://facesbeauty.ma/media/catalog/product/cache/6458761736b0f9ae6a52a8f115b1b964/5/6/564565_swatch_1.jpg' },
    p2: { title: 'Paradoxe Radical',        price: 1360, img: 'https://facesbeauty.ma/media/catalog/product/cache/6458761736b0f9ae6a52a8f115b1b964/1/_/1_7.png' },
    p3: { title: 'YSL Libre',               price: 1000, img: 'https://facesbeauty.ma/media/catalog/product/cache/6458761736b0f9ae6a52a8f115b1b964/y/s/ysl_dmi_fraw_libre_l_eau-nue-25_digital-still-life_duo-50ml_edp_eau-nue_water-effect_square_3000x3000px_rgb.jpg' },
    p4: { title: 'Valentino',               price: 1470, img: 'https://facesbeauty.ma/media/catalog/product/cache/605df3016a26aeb30bbd1f2d215abde1/c/a/capture_d_e_cran_2025-05-13_104113.png' },
    p5: { title: 'Ombré Leather EDP',       price: 1700, img: 'https://facesbeauty.ma/media/catalog/product/cache/6458761736b0f9ae6a52a8f115b1b964/8/8/888066075145_5.jpg' },
    p6: { title: 'Carolina Herrera',        price: 1550, img: 'https://facesbeauty.ma/media/catalog/product/cache/6458761736b0f9ae6a52a8f115b1b964/p/1/p10047537_1.jpg' },
  };

  let cart = [];

  function addToCart(id) {
    const p = PRODUCTS[id];
    if (!p) return;
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, ...p, qty: 1 });
    renderCart();
    openCart();
    showToast('✓ ' + p.title + ' ajouté au panier !');
  }

  function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    renderCart();
  }

  function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) removeFromCart(id);
    else renderCart();
  }

  function openCart() {
    document.getElementById('hifa-cart-drawer').classList.add('open');
    document.getElementById('hifa-cart-overlay').classList.add('open');
  }
  function closeCart() {
    document.getElementById('hifa-cart-drawer').classList.remove('open');
    document.getElementById('hifa-cart-overlay').classList.remove('open');
  }

  function renderCart() {
    const list   = document.getElementById('hifa-cart-list');
    const total  = document.getElementById('hifa-cart-total');
    const badge  = document.getElementById('hifa-cart-badge');
    const navBadge = document.getElementById('cartCount');
    const empty  = document.getElementById('hifa-cart-empty');

    const totalQty   = cart.reduce((s, i) => s + i.qty, 0);
    const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

    badge.textContent = totalQty;
    badge.style.display = totalQty > 0 ? 'flex' : 'none';
    navBadge.textContent = totalQty;

    if (cart.length === 0) {
      list.innerHTML = '';
      empty.style.display = 'flex';
      total.textContent = '0.00 Dhs';
      return;
    }

    empty.style.display = 'none';
    list.innerHTML = cart.map(item => `
      <div class="hifa-cart-item">
        <img src="${item.img}" alt="${item.title}">
        <div class="hifa-cart-item-info">
          <p class="hifa-cart-item-title">${item.title}</p>
          <p class="hifa-cart-item-price">${(item.price * item.qty).toFixed(2)} Dhs</p>
          <div class="hifa-cart-qty">
            <button onclick="changeQty('${item.id}', -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="changeQty('${item.id}', 1)">+</button>
          </div>
        </div>
        <button class="hifa-cart-remove" onclick="removeFromCart('${item.id}')" title="Supprimer">✕</button>
      </div>
    `).join('');

    total.textContent = totalPrice.toFixed(2) + ' Dhs';
  }

  function showToast(msg) {
    const t = document.getElementById('hifa-toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2800);
  }

  /* ==================== CONNEXION ==================== */
  function handleConnexion() {
    const nom    = document.getElementById('nom');
    const gmail  = document.getElementById('gmail');
    const numero = document.getElementById('numero');
    let valid = true;

    [nom, gmail, numero].forEach(input => {
      if (!input.value.trim()) {
        input.classList.remove('valid');
        input.classList.add('error');
        valid = false;
      } else {
        input.classList.remove('error');
        input.classList.add('valid');
      }
    });

    if (valid) {
      showToast('✓ Connexion réussie ! Bienvenue ' + nom.value.trim().split(' ')[0] + ' !');
    } else {
      showToast('⚠️ Veuillez remplir tous les champs.');
    }
  }

  /* ==================== BULLETIN ==================== */
  function handleNewsletter() {
    const input = document.querySelector('.newsletter-form input');
    if (input.value && input.value.includes('@')) {
      showToast('✓ Merci ! Vous êtes inscrit(e) à notre newsletter.');
      input.value = '';
    } else {
      showToast('⚠️ Veuillez entrer une adresse e-mail valide.');
    }
  }

  /* ==================== ANIMER AU DÉFILEMENT ==================== */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.card, .testimonial-card, .cat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease, box-shadow 0.3s ease, transform 0.3s ease';
    observer.observe(el);
  });

  renderCart();