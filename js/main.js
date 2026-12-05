// ===== PRODUCT DATA =====
const bestSellers = [
    {
        id: 1,
        name: 'FitWatch XDH Fitness Smart Watch',
        category: 'Smartwatch',
        price: 599000,
        oldPrice: 799000,
        rating: 4.8,
        reviews: 2341,
        icon: 'fas fa-clock',
        badge: 'hot',
        badgeText: 'HOT'
    },
    {
        id: 2,
        name: 'Wireless Earbuds Headphones Pro',
        category: 'Audio',
        price: 549000,
        oldPrice: null,
        rating: 4.7,
        reviews: 1856,
        icon: 'fas fa-headphones-alt',
        badge: null
    },
    {
        id: 3,
        name: 'Portable Bluetooth Speaker Silver',
        category: 'Audio',
        price: 649000,
        oldPrice: 799000,
        rating: 4.6,
        reviews: 987,
        icon: 'fas fa-volume-up',
        badge: 'sale',
        badgeText: 'SALE'
    },
    {
        id: 4,
        name: 'Desktop PC 24GB + 29" Screen',
        category: 'Komputer',
        price: 15499000,
        oldPrice: null,
        rating: 4.9,
        reviews: 432,
        icon: 'fas fa-desktop',
        badge: 'hot',
        badgeText: 'HOT'
    },
    {
        id: 5,
        name: 'Space Tablet 10.4" Wi-Fi 32GB',
        category: 'Tablet',
        price: 899000,
        oldPrice: 1099000,
        rating: 4.5,
        reviews: 654,
        icon: 'fas fa-tablet-alt',
        badge: 'sale',
        badgeText: '-18%'
    },
    {
        id: 6,
        name: 'Wireless Mini Projector 4K',
        category: 'Smart Home',
        price: 799000,
        oldPrice: null,
        rating: 4.7,
        reviews: 321,
        icon: 'fas fa-video',
        badge: null
    },
    {
        id: 7,
        name: 'Smartphone Pro S 5G 128GB',
        category: 'Smartphone',
        price: 8499000,
        oldPrice: 9999000,
        rating: 4.8,
        reviews: 1287,
        icon: 'fas fa-mobile-alt',
        badge: 'hot',
        badgeText: 'BEST'
    },
    {
        id: 8,
        name: 'Touch Screen Laptop 12GB RAM',
        category: 'Laptop',
        price: 10499000,
        oldPrice: null,
        rating: 4.6,
        reviews: 543,
        icon: 'fas fa-laptop',
        badge: null
    }
];

const newArrivals = [
    {
        id: 9,
        name: 'Pantony X21 5G, 128GB With Z Pen',
        category: 'Smartphone',
        price: 8999000,
        oldPrice: null,
        rating: 4.8,
        reviews: 128,
        icon: 'fas fa-mobile',
        badge: 'new',
        badgeText: 'NEW'
    },
    {
        id: 10,
        name: 'Portable Bluetooth Speaker With Handle',
        category: 'Audio',
        price: 749000,
        oldPrice: 899000,
        rating: 4.5,
        reviews: 89,
        icon: 'fas fa-bluetooth-b',
        badge: 'new',
        badgeText: 'NEW'
    },
    {
        id: 11,
        name: 'White Buds Wireless Earbuds ANC',
        category: 'Audio',
        price: 649000,
        oldPrice: null,
        rating: 4.7,
        reviews: 156,
        icon: 'fas fa-ear-listen',
        badge: 'new',
        badgeText: 'NEW'
    },
    {
        id: 12,
        name: 'Smartwatch Moon Series With Charger',
        category: 'Smartwatch',
        price: 649000,
        oldPrice: 799000,
        rating: 4.6,
        reviews: 201,
        icon: 'fas fa-watch',
        badge: 'sale',
        badgeText: '-19%'
    },
    {
        id: 13,
        name: 'Touchscreen Laptop 16" 12GB Memory',
        category: 'Laptop',
        price: 10499000,
        oldPrice: null,
        rating: 4.7,
        reviews: 67,
        icon: 'fas fa-laptop-code',
        badge: 'new',
        badgeText: 'NEW'
    },
    {
        id: 14,
        name: 'Drums Pro Wireless On-Ear Headphones',
        category: 'Audio',
        price: 599000,
        oldPrice: 749000,
        rating: 4.8,
        reviews: 312,
        icon: 'fas fa-headphones',
        badge: 'sale',
        badgeText: '-20%'
    },
    {
        id: 15,
        name: 'Box Shape Silver Portable Bluetooth Speaker',
        category: 'Audio',
        price: 649000,
        oldPrice: null,
        rating: 4.5,
        reviews: 178,
        icon: 'fas fa-speaker',
        badge: 'new',
        badgeText: 'NEW'
    },
    {
        id: 16,
        name: 'Corr Desktop 24GB Memory + 29" Screen',
        category: 'Komputer',
        price: 15499000,
        oldPrice: null,
        rating: 4.9,
        reviews: 45,
        icon: 'fas fa-tv',
        badge: 'new',
        badgeText: 'NEW'
    }
];

const reviews = [
    {
        name: 'Marcus T.',
        role: 'Pelanggan Tetap',
        rating: 5,
        text: 'Produk berkualitas banget! Pengiriman cepat, packing rapi, dan customer service-nya responsif banget. Pertama kali belanja di sini langsung nambah lagi. Recommended!',
        avatar: 'MT'
    },
    {
        name: 'Marry W.',
        role: 'Gamer & Tech Enthusiast',
        rating: 4,
        text: 'Headphone gaming yang saya beli suara nya mantap banget. Bass-nya dalam tapi tidak bikin sakit telinga. Pengiriman sampai tepat waktu, sesuai estimasi.',
        avatar: 'MW'
    },
    {
        name: 'Ben C.',
        role: 'Freelance Designer',
        rating: 5,
        text: 'Laptopnya top banget buat kerja desain. Layarnya jernih, performa kenceng, dan harganya jauh lebih murah dibanding toko lain. Terima kasih TechGear!',
        avatar: 'BC'
    },
    {
        name: 'Emily A.',
        role: 'Content Creator',
        rating: 5,
        text: 'Smartphone camera-nya luar biasa! Foto dan video hasilnya sangat bagus. Battery juga awet seharian full pemakaian. Definitely worth every penny!',
        avatar: 'EA'
    },
    {
        name: 'Yan I.',
        role: 'Mahasiswa',
        rating: 4,
        text: 'Tablet murah meriah tapi kualitasnya tidak murahan. Cocok banget buat kuliah dan nonton drakor. Delivery juga cepat sampai di hari kedua.',
        avatar: 'YI'
    },
    {
        name: 'Sarah L.',
        role: 'Ibu Rumah Tangga',
        rating: 5,
        text: 'Smart TV nya mudah di-setup, gambar jelas, dan suara cukup bagus buat ruang tengah. Harganya juga bersaing dengan marketplace lain.',
        avatar: 'SL'
    }
];

// ===== CART =====
let cart = [];

// ===== FORMAT RUPIAH =====
function formatRupiah(angka) {
    return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// ===== RENDER PRODUCT CARD =====
function renderProductCard(product) {
    const stars = generateStars(product.rating);
    const badgeHTML = product.badge 
        ? `<div class="product-badge badge-${product.badge}">${product.badgeText}</div>` 
        : '';
    const oldPriceHTML = product.oldPrice 
        ? `<small>${formatRupiah(product.oldPrice)}</small>` 
        : '';

    return `
        <div class="product-card fade-in" data-id="${product.id}">
            ${badgeHTML}
            <div class="product-image">
                <i class="${product.icon}"></i>
                <div class="product-actions">
                    <button class="action-btn" title="Wishlist"><i class="far fa-heart"></i></button>
                    <button class="action-btn" title="Quick View"><i class="far fa-eye"></i></button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    ${stars}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-footer">
                    <div class="product-price">${oldPriceHTML}${formatRupiah(product.price)}</div>
                    <button class="add-cart-btn" onclick="addToCart(${product.id})" title="Tambah ke keranjang">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ===== GENERATE STARS =====
function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalf && fullStars < 5) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// ===== RENDER PRODUCTS =====
function renderProducts() {
    const bestGrid = document.getElementById('bestSellersGrid');
    const newGrid = document.getElementById('newArrivalsGrid');
    
    if (bestGrid) {
        bestGrid.innerHTML = bestSellers.map(p => renderProductCard(p)).join('');
    }
    if (newGrid) {
        newGrid.innerHTML = newArrivals.map(p => renderProductCard(p)).join('');
    }
}

// ===== RENDER REVIEWS =====
function renderReviews() {
    const reviewsGrid = document.getElementById('reviewsGrid');
    if (!reviewsGrid) return;

    reviewsGrid.innerHTML = reviews.map(r => `
        <div class="review-card fade-in">
            <div class="review-stars">${generateStars(r.rating)}</div>
            <p class="review-text">"${r.text}"</p>
            <div class="review-author">
                <div class="author-avatar">${r.avatar}</div>
                <div>
                    <div class="author-name">${r.name}</div>
                    <div class="author-role">${r.role}</div>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== CART FUNCTIONS =====
function addToCart(productId) {
    const allProducts = [...bestSellers, ...newArrivals];
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showCartToast(product.name);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const totalPrice = document.getElementById('totalPrice');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    cartCount.textContent = totalItems;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-basket"></i>
                <p>Keranjang masih kosong</p>
                <span>Yuk, mulai belanja!</span>
            </div>
        `;
        cartFooter.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item" style="display: flex; gap: 14px; padding: 16px 0; border-bottom: 1px solid var(--gray-200);">
                <div style="width: 60px; height: 60px; border-radius: var(--radius); background: var(--gray-100); display: flex; align-items: center; justify-content: center; font-size: 28px; color: var(--primary); flex-shrink: 0;">
                    <i class="${item.icon}"></i>
                </div>
                <div style="flex: 1; min-width: 0;">
                    <div style="font-weight: 600; font-size: 14px; color: var(--gray-900); margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${item.name}</div>
                    <div style="display: flex; align-items: center; justify-content: space-between;">
                        <span style="font-weight: 700; color: var(--primary); font-size: 15px;">${formatRupiah(item.price)}</span>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <button onclick="changeQty(${item.id}, -1)" style="width: 24px; height: 24px; border-radius: 50%; background: var(--gray-200); color: var(--gray-700); font-size: 12px;">-</button>
                            <span style="font-weight: 600; font-size: 14px;">${item.quantity}</span>
                            <button onclick="changeQty(${item.id}, 1)" style="width: 24px; height: 24px; border-radius: 50%; background: var(--primary); color: white; font-size: 12px;">+</button>
                        </div>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" style="color: var(--gray-400); font-size: 14px; align-self: flex-start;" aria-label="Remove">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
        cartFooter.style.display = 'block';
        totalPrice.textContent = formatRupiah(total);
    }
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    
    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
    }
}

function showCartToast(productName) {
    // Simple visual feedback - animate cart button
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.style.transform = 'scale(1.2)';
        setTimeout(() => cartBtn.style.transform = '', 200);
    }
}

// ===== CART TOGGLE =====
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

// ===== NAVBAR SCROLL =====
function handleNavbarScroll() {
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// ===== SCROLL ANIMATIONS =====
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ===== HAMBURGER MENU =====
function setupHamburger() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ===== BACK TO TOP =====
function setupBackToTop() {
    const btn = document.getElementById('backToTop');
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ===== CART EVENT LISTENERS =====
function setupCartListeners() {
    const cartBtn = document.querySelector('.cart-btn');
    const closeBtn = document.getElementById('cartClose');
    const overlay = document.getElementById('cartOverlay');

    if (cartBtn) cartBtn.addEventListener('click', (e) => { e.preventDefault(); toggleCart(); });
    if (closeBtn) closeBtn.addEventListener('click', toggleCart);
    if (overlay) overlay.addEventListener('click', toggleCart);
}

// ===== CHECKOUT =====
function setupCheckout() {
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length > 0) {
                alert(`Terima kasih! Total belanja: ${formatRupiah(cart.reduce((s, i) => s + i.price * i.quantity, 0))}\n\nDemo website — fitur checkout akan segera hadir! 🛒`);
            }
        });
    }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderReviews();
    setupHamburger();
    setupBackToTop();
    setupCartListeners();
    setupCheckout();
    updateCartUI();

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    // Setup scroll animations after products are rendered
    setTimeout(setupScrollAnimations, 100);
});
