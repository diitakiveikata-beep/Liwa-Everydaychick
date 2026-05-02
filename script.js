// script.js
document.addEventListener('DOMContentLoaded', () => {


    /* ══════════════════════════════════════════
       AUTOMATIC SLIDESHOW
       - Slides every 5 seconds automatically
       - Never pauses (not even on hover)
       - Arrows & dots still work manually
       - Progress bar fills up as timer counts
    ══════════════════════════════════════════ */

    const slides      = document.querySelectorAll('.hero-slide');
    const dots        = document.querySelectorAll('.slide-dot');
    const prevBtn     = document.getElementById('slidePrev');
    const nextBtn     = document.getElementById('slideNext');
    const progressBar = document.getElementById('slideProgressBar');

    let currentSlide  = 0;
    const SLIDE_DELAY = 5000; // 5 seconds — change number to adjust speed
    let autoTimer     = null;

    /* ── Go to a specific slide ── */
    function goToSlide(index) {
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');

        animateProgressBar();
    }

    /* ── Progress bar fills from 0 to 100% over SLIDE_DELAY ms ── */
    function animateProgressBar() {
        if (!progressBar) return;
        progressBar.style.transition = 'none';
        progressBar.style.width = '0%';
        void progressBar.offsetWidth; // force reflow
        progressBar.style.transition = `width ${SLIDE_DELAY}ms linear`;
        progressBar.style.width = '100%';
    }

    /* ── Start automatic timer — ALWAYS RUNNING ── */
    function startAutoSlide() {
        if (autoTimer) clearInterval(autoTimer);
        autoTimer = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, SLIDE_DELAY);
        animateProgressBar();
    }

    /* ── Arrow buttons ── */
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToSlide(currentSlide - 1);
            startAutoSlide(); // restart 5s count from click
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goToSlide(currentSlide + 1);
            startAutoSlide();
        });
    }

    /* ── Dot navigation ── */
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goToSlide(parseInt(dot.getAttribute('data-slide')));
            startAutoSlide();
        });
    });

    /* ── Swipe support on mobile ── */
    let touchStartX = 0;
    const slideshowEl = document.querySelector('.hero-slideshow');
    if (slideshowEl) {
        slideshowEl.addEventListener('touchstart', e => {
            touchStartX = e.touches[0].clientX;
        }, { passive: true });
        slideshowEl.addEventListener('touchend', e => {
            const diff = touchStartX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) {
                diff > 0 ? goToSlide(currentSlide + 1) : goToSlide(currentSlide - 1);
                startAutoSlide();
            }
        });
    }

    /* ── Keyboard arrows ── */
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft')  { goToSlide(currentSlide - 1); startAutoSlide(); }
        if (e.key === 'ArrowRight') { goToSlide(currentSlide + 1); startAutoSlide(); }
    });

    /* ══ LAUNCH AUTOMATIC SLIDESHOW ON PAGE LOAD ══ */
    startAutoSlide();


    /* ══════════════════════════════════════════
       PRODUCT CATALOG
    ══════════════════════════════════════════ */
    const products = [
        { id: 1, name: "LIWA Lip Gloss (Strawberry Shine)",   price: 12.5, category: "gloss",     image: "images/LIWALIPGLOSS.png" },
        { id: 2, name: "Customizable Key Tag (name + charm)", price: 8.9,  category: "accessory", image: "images/CUSTKEYTAG.png" },
        { id: 3, name: "Beaded Keychain Set (pastel mix)",    price: 6.5,  category: "accessory", image: "images/BEADEDKEYCHAIN.png" },
        { id: 4, name: "LIWA Floral Tote Bag (plain chic)",   price: 15.0, category: "bag",       image: "images/FLORALTOTEBAG.png" },
        { id: 5, name: "Lip Tint Trio (3 flavors)",           price: 24.0, category: "gloss",     image: "images/LIPTINTTRIO.png" },
        { id: 6, name: "Cute Charm Bracelet (girly beads)",   price: 9.9,  category: "jewelry",   image: "images/CUTECHARM.png" },
        { id: 7, name: "Gloss + Keychain Duo (gift set)",     price: 18.0, category: "set",       image: "images/GIFTSET.png" },
        { id: 8, name: "Holographic Sticker Pack (LIWA)",     price: 4.5,  category: "extra",     image: "images/STICKER.png" }
    ];

    const bundleProduct = {
        id: 999,
        name: "LIWA Everyday Chic Tote Set (bag + gloss key tag)",
        price: 20.0,
        image: "images/TOTESET.png"
    };

    let cart = [];

    const productsGrid  = document.getElementById('productsGrid');
    const cartCountSpan = document.getElementById('cartCount');
    const cartDrawer    = document.getElementById('cartDrawer');
    const cartOverlay   = document.getElementById('cartOverlay');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartTotalSpan = document.getElementById('cartTotalPrice');
    const cartIconBtn   = document.getElementById('cartIconBtn');
    const closeCartBtn  = document.getElementById('closeCartBtn');

    function saveCart() {
        localStorage.setItem('liwaCart', JSON.stringify(cart));
        updateCartUI();
        updateCartIconCount();
    }

    function loadCart() {
        const stored = localStorage.getItem('liwaCart');
        cart = stored ? JSON.parse(stored) : [];
        updateCartUI();
        updateCartIconCount();
    }

    function updateCartIconCount() {
        cartCountSpan.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    }

    function updateCartUI() {
        if (!cartItemsList) return;
        if (cart.length === 0) {
            cartItemsList.innerHTML = '<div class="empty-cart-msg">✨ your bag is empty, cutie. add some chic! ✨</div>';
            cartTotalSpan.innerText = '0.00';
            return;
        }
        let html = '';
        let total = 0;
        cart.forEach((item, idx) => {
            total += item.price * item.quantity;
            html += `
                <div class="cart-item">
                    <div>
                        <strong>${item.name}</strong> x${item.quantity}
                        <br/><small>$${item.price.toFixed(2)} FJD</small>
                    </div>
                    <div>
                        <button class="remove-one-item" data-idx="${idx}"
                            style="background:#ffe0ec;border:none;border-radius:20px;padding:4px 10px;margin-right:5px;cursor:pointer;">−</button>
                        <button class="remove-item-btn" data-idx="${idx}"
                            style="background:#ffb7c7;border:none;border-radius:20px;padding:4px 8px;cursor:pointer;">🗑️</button>
                    </div>
                </div>`;
        });
        cartItemsList.innerHTML = html;
        cartTotalSpan.innerText = total.toFixed(2);

        document.querySelectorAll('.remove-one-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-idx'));
                if (cart[idx]) {
                    cart[idx].quantity > 1 ? cart[idx].quantity-- : cart.splice(idx, 1);
                    saveCart();
                }
            });
        });
        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                cart.splice(parseInt(btn.getAttribute('data-idx')), 1);
                saveCart();
            });
        });
    }

    function addToCart(product, quantity = 1) {
        const existing = cart.find(item => item.id === product.id);
        existing ? existing.quantity += quantity : cart.push({ ...product, quantity });
        saveCart();
        openCartDrawer();
    }

    function openCartDrawer() {
        cartDrawer.classList.add('open');
        cartOverlay.classList.add('active');
    }

    function closeCartDrawer() {
        cartDrawer.classList.remove('open');
        cartOverlay.classList.remove('active');
    }

    function renderProducts() {
        if (!productsGrid) return;
        const allProducts = [...products, { ...bundleProduct, id: 1000 }];
        productsGrid.innerHTML = '';
        allProducts.forEach(prod => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img">
                    <img src="${prod.image}" alt="${prod.name}" class="product-card-img" />
                </div>
                <div class="product-title">${prod.name}</div>
                <div class="product-price">$${prod.price.toFixed(2)} FJD</div>
                <button class="add-to-cart" data-id="${prod.id}">add to cart</button>
            `;
            productsGrid.appendChild(card);
        });

        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const found = id === 1000
                    ? { ...bundleProduct, id: 1000 }
                    : products.find(p => p.id === id);
                if (found) {
                    addToCart({ ...found });
                    btn.textContent = '✓ added!';
                    btn.style.background = 'var(--raspberry)';
                    btn.style.color = 'white';
                    setTimeout(() => {
                        btn.textContent = 'add to cart';
                        btn.style.background = '';
                        btn.style.color = '';
                    }, 1500);
                }
            });
        });
    }

    document.querySelector('[data-bundle-add]')?.addEventListener('click', () => {
        addToCart({ ...bundleProduct, id: 1001 }, 1);
    });

    document.querySelector('.shop-now-btn')?.addEventListener('click', () => {
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });

    cartIconBtn?.addEventListener('click', openCartDrawer);
    closeCartBtn?.addEventListener('click', closeCartDrawer);
    cartOverlay?.addEventListener('click', closeCartDrawer);

    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
        cart.length === 0
            ? alert('💕 Your bag is empty, add some LIWA goodies!')
            : alert(`✨ Thanks for shopping LIWA!\nTotal: $${cartTotalSpan.innerText} FJD ✨`);
    });

    loadCart();
    renderProducts();

});