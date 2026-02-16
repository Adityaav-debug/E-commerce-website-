// Configuration
window.API_URL = 'http://localhost:3000/api';
window.USER_ID = 'aditya@example.com'; // Current user

const API_URL = window.API_URL;
const USER_ID = window.USER_ID;

// State management
let cart = [];
let wishlist = [];
let allProducts = [];
let currentCategory = 'Popular';

document.addEventListener('DOMContentLoaded', async function () {
    // Load products in background for search/filtering
    await loadProducts(null, false);

    await loadCart();
    await loadWishlist();
    setupEventListeners();
    setupStaggerAnimation();
    updateWishlistBadge();

    // Handle home page specific URL params (like from categories page)
    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get('cat');
    if (cat) {
        filterByCategory(cat);
    }
});

// ==================== API FUNCTIONS ====================

// Load all products from backend
async function loadProducts(category = null, shouldDisplay = true) {
    try {
        const url = category
            ? `${API_URL}/products/category/${category}`
            : `${API_URL}/products`;

        const response = await fetch(url);
        allProducts = await response.json();

        // Only display if explicitly requested (search/filter)
        if (shouldDisplay && document.querySelector('.main-products-grid')) {
            displayProducts(allProducts);
        }
    } catch (error) {
        console.error('Error loading products:', error);
    }
}



// Search products
async function searchProducts(query) {
    try {
        if (!query || query.trim() === '') {
            displayProducts(allProducts);
            return;
        }

        const response = await fetch(`${API_URL}/products/search?q=${encodeURIComponent(query)}`);
        const products = await response.json();
        displayProducts(products);

        const existingMessage = document.querySelector('.search-results-message');
        if (existingMessage) existingMessage.remove();

        const resultsMessage = document.createElement('div');
        resultsMessage.className = 'search-results-message';
        resultsMessage.textContent = `Found ${products.length} results for "${query}"`;
        resultsMessage.style.cssText = 'padding: 1rem; text-align: center; background: rgba(255,255,255,0.1); margin: 1rem 0; border-radius: 0.5rem;';

        const firstSection = document.querySelector('.featured-products');
        if (firstSection) {
            firstSection.insertBefore(resultsMessage, firstSection.querySelector('.products-grid'));
        }
    } catch (error) {
        console.error('Error searching products:', error);
    }
}

// Load cart from backend
async function loadCart() {
    try {
        const response = await fetch(`${API_URL}/cart/${USER_ID}`);
        const cartData = await response.json();
        cart = cartData.items || [];
        updateCartDisplay();
    } catch (error) {
        console.error('Error loading cart:', error);
    }
}

// Add item to cart
async function addToCart(productId, name, price, image) {
    try {
        const response = await fetch(`${API_URL}/cart/${USER_ID}/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId, name, price, image })
        });

        const cartData = await response.json();
        cart = cartData.items || [];
        updateCartDisplay();
        return true;
    } catch (error) {
        console.error('Error adding to cart:', error);
        return false;
    }
}

// Remove item from cart (Updated for cart page)
async function removeFromCart(productId) {
    try {
        const response = await fetch(`${API_URL}/cart/${USER_ID}/remove/${productId}`, {
            method: 'DELETE'
        });

        const cartData = await response.json();
        cart = cartData.items || [];
        updateCartDisplay();
        // If we are on cart.html, this will be handled by the page's local script but keeping here for consistency
        if (window.location.pathname.includes('cart.html')) {
            window.location.reload();
        }
    } catch (error) {
        console.error('Error removing from cart:', error);
    }
}

// Load wishlist from backend
async function loadWishlist() {
    try {
        const response = await fetch(`${API_URL}/wishlist/${USER_ID}`);
        wishlist = await response.json();
        updateWishlistBadge();
    } catch (error) {
        console.error('Error loading wishlist:', error);
    }
}

// Add to wishlist
async function addToWishlist(productId) {
    try {
        const response = await fetch(`${API_URL}/wishlist/${USER_ID}/add`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId })
        });

        wishlist = await response.json();
        updateWishlistBadge();
        return true;
    } catch (error) {
        console.error('Error adding to wishlist:', error);
        return false;
    }
}

// Remove from wishlist
async function removeFromWishlist(productId) {
    try {
        const response = await fetch(`${API_URL}/wishlist/${USER_ID}/remove/${productId}`, {
            method: 'DELETE'
        });

        wishlist = await response.json();
        updateWishlistBadge();
        return true;
    } catch (error) {
        console.error('Error removing from wishlist:', error);
        return false;
    }
}

// ==================== UI FUNCTIONS ====================

function displayProducts(products) {
    const grid = document.querySelector('.main-products-grid');
    const section = document.querySelector('.search-results-section');
    const infoSection = document.getElementById('websiteInfo');

    if (!grid) return;

    // Hide home-only content when showing specific results
    if (infoSection) infoSection.style.display = 'none';

    // Show the hidden search/filter section
    if (section) section.style.display = 'block';

    grid.innerHTML = '';
    products.forEach(product => {
        grid.appendChild(createProductCard(product));
    });

    // Smooth scroll to results
    if (section && products.length > 0) {
        window.scrollTo({ top: section.offsetTop - 80, behavior: 'smooth' });
    }
}

function resetHomePage() {
    const section = document.querySelector('.search-results-section');
    const infoSection = document.getElementById('websiteInfo');

    if (section) section.style.display = 'none';
    if (infoSection) infoSection.style.display = 'block';

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.setAttribute('data-product-id', product._id);

    const stars = generateStars(product.rating);
    const isLiked = wishlist.some(item => (item._id || item) === product._id);

    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image.startsWith('http') ? product.image : '/images/' + product.image}"
                 alt="${product.name}"
                 onerror="handleImageError(this, '${product.image}')"
                 onload="console.log('🖼️ Image loaded successfully:', '${product.image}')">
            <button class="wishlist-icon ${isLiked ? 'liked' : ''}" data-product-id="${product._id}" style="${isLiked ? 'background: #EC4899; color: white;' : ''}">
                <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
            </button>
        </div>
        <div class="product-info">
            <h3 class="product-name">${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <div class="product-rating">
                <div class="stars">${stars}</div>
                <span class="rating-count">(${product.reviews})</span>
            </div>
            <button class="add-to-cart-btn" data-product-id="${product._id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.image}">
                Add to Cart
            </button>
        </div>
    `;

    return card;
}



function generateStars(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

function updateCartDisplay() {
    const cartBtn = document.querySelector('.cart-btn');
    if (!cartBtn) return;
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    cartBtn.innerHTML = `<i class="fas fa-shopping-cart"></i> Cart ${itemCount > 0 ? `(${itemCount})` : ''}`;
}

function updateWishlistBadge() {
    const badge = document.querySelector('.wishlist-count');
    if (badge) {
        badge.textContent = wishlist.length;
        badge.style.display = wishlist.length > 0 ? 'block' : 'none';
    }
}

// Redirect to cart page instead of modal
function openCartPage() {
    window.location.href = 'cart.html';
}

// Redesigned Elegant Categories Modal
function showCategoriesMenu() {
    const categories = [
        { name: 'Electronics', icon: 'fas fa-laptop' },
        { name: 'Apparel', icon: 'fas fa-tshirt' },
        { name: 'All Products', icon: 'fas fa-grid-2' }
    ];

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    let menuHTML = `
        <div class="custom-modal">
            <h2 class="modal-title">Explore Categories</h2>
            <div class="category-list">
    `;

    categories.forEach(cat => {
        menuHTML += `
            <div class="category-item" onclick="filterByCategory('${cat.name}')">
                <i class="${cat.icon}"></i>
                <span>${cat.name}</span>
            </div>
        `;
    });

    menuHTML += `
            </div>
            <button class="modal-close-btn" onclick="closeModal()">Close</button>
        </div>
    `;

    overlay.innerHTML = menuHTML;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
}

// Elegant About Modal
function showAboutInfo() {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    const aboutHTML = `
        <div class="custom-modal">
            <h2 class="modal-title">About Our Store</h2>
            <div class="about-card">
                <h3>Welcome to Aditya's E-Commerce</h3>
                <p>Experience the future of online shopping with our premium selection of electronics and apparel. We pride ourselves on delivering quality products with a seamless user experience.</p>
                <p><strong>Our Mission:</strong> To provide top-tier products with cutting-edge technology and modern design aesthetics.</p>
                <p>Built with Node.js, Express, and MongoDB for a robust full-stack experience.</p>
            </div>
            <button class="modal-close-btn" onclick="closeModal()">Close</button>
        </div>
    `;

    overlay.innerHTML = aboutHTML;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });
}

function closeModal() {
    const modal = document.querySelector('.modal-overlay');
    if (modal) modal.remove();
}

// ==================== EVENT LISTENERS ====================

function setupEventListeners() {
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const page = this.textContent.trim();

            switch (page) {
                case 'Home':
                    if (window.location.pathname.includes('cart.html')) {
                        window.location.href = 'index.html';
                    } else {
                        resetHomePage();
                    }
                    break;
                case 'Shop':
                    if (window.location.pathname.includes('cart.html')) {
                        window.location.href = 'index.html#shop';
                    } else {
                        window.scrollTo({ top: document.querySelector('.featured-products').offsetTop - 100, behavior: 'smooth' });
                    }
                    break;
                case 'Categories':
                    window.location.href = 'categories.html';
                    break;
                case 'About':
                    showAboutInfo();
                    break;
            }
        });
    });

    // Make product cards clickable for details
    document.addEventListener('click', function (e) {
        const card = e.target.closest('.product-card');
        const cartBtn = e.target.closest('.add-to-cart-btn');
        const heartBtn = e.target.closest('.wishlist-icon');

        // Only navigate if we didn't click a button inside the card
        if (card && !cartBtn && !heartBtn) {
            const productId = card.getAttribute('data-product-id');
            window.location.href = `product.html?id=${productId}`;
        }
    });

    // Filter tabs
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(button => {
        button.addEventListener('click', async function () {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const category = this.textContent.trim();
            currentCategory = category;

            if (category === 'Latest' || category === 'Popular') {
                await loadProducts();
            } else {
                await loadProducts(category);
            }
        });
    });

    // Add to cart buttons (using event delegation)
    document.addEventListener('click', async function (e) {
        const cartBtn = e.target.closest('.add-to-cart-btn');
        if (cartBtn) {
            const productId = cartBtn.getAttribute('data-product-id');
            const name = cartBtn.getAttribute('data-name');
            const price = parseFloat(cartBtn.getAttribute('data-price'));
            const image = cartBtn.getAttribute('data-image');

            const success = await addToCart(productId, name, price, image);

            if (success) {
                cartBtn.textContent = 'Added!';
                cartBtn.style.background = '#10B981';
                setTimeout(() => {
                    cartBtn.textContent = 'Add to Cart';
                    cartBtn.style.background = '';
                }, 1500);
            }
        }
    });

    // Wishlist buttons (using event delegation)
    document.addEventListener('click', async function (e) {
        const wishlistBtn = e.target.closest('.wishlist-icon');
        if (wishlistBtn) {
            const productId = wishlistBtn.getAttribute('data-product-id');
            const heartIcon = wishlistBtn.querySelector('i');

            if (heartIcon.classList.contains('far')) {
                await addToWishlist(productId);
                heartIcon.classList.remove('far');
                heartIcon.classList.add('fas');
                wishlistBtn.style.background = '#EC4899';
                wishlistBtn.style.color = '#FFFFFF';
            } else {
                await removeFromWishlist(productId);
                heartIcon.classList.remove('fas');
                heartIcon.classList.add('far');
                wishlistBtn.style.background = '';
                wishlistBtn.style.color = '';
            }
        }
    });

    // Cart button redirect
    const cartBtn = document.querySelector('.cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', openCartPage);
    }

    // Search functionality
    const heroSearchInput = document.querySelector('.hero-search input');
    const heroSearchBtn = document.querySelector('.search-submit');
    const navSearchInput = document.querySelector('.nav-search-input');

    if (heroSearchBtn && heroSearchInput) {
        heroSearchBtn.addEventListener('click', () => searchProducts(heroSearchInput.value));
        heroSearchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') searchProducts(heroSearchInput.value); });
    }

    if (navSearchInput) {
        navSearchInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') searchProducts(navSearchInput.value); });
    }
}

async function filterByCategory(category) {
    closeModal();
    if (category === 'All Products') {
        await loadProducts();
    } else {
        await loadProducts(category);
    }
    const productsSection = document.querySelector('.featured-products');
    if (productsSection) {
        window.scrollTo({ top: productsSection.offsetTop - 100, behavior: 'smooth' });
    } else {
        window.location.href = 'index.html';
    }
}

function setupStaggerAnimation() {
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
}

// Fallback image for broken links
function handleImageError(img, url) {
    console.error('❌ Failed to load image:', url || img.src);
    img.src = 'https://placehold.co/400x400?text=Image+Not+Found';
    img.onerror = null; // Prevent infinite loop
}

// Silent auto-fix for broken data (run once)
(async () => {
    if (!localStorage.getItem('database_repaired_v6')) {
        try {
            console.log('🛠️ Running silent database repair v6...');
            await fetch(`${window.API_URL}/reseed`);
            localStorage.setItem('database_repaired_v6', 'true');
            // No reload needed, the first fetch will get the fresh data anyway
        } catch (e) {
            console.error('Auto-fix failed:', e);
        }
    }
})();

// Window functions
window.handleImageError = handleImageError;
window.closeModal = closeModal;
window.filterByCategory = filterByCategory;
window.removeFromCart = removeFromCart;
