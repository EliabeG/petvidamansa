// ============================================
// PET VIDA MANSA - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initBannerSlider();
    initMobileMenu();
    initCartSidebar();
    initBackToTop();
    initProductCards();
    initDropdowns();
    initSearch();
    initNewsletter();
    initProductsPage();
});

// Banner Slider
function initBannerSlider() {
    const slides = document.querySelectorAll('.banner-slide');
    const dots = document.querySelectorAll('.banner-dots .dot');
    const prevBtn = document.getElementById('banner-prev');
    const nextBtn = document.getElementById('banner-next');

    if (slides.length === 0) return;

    let currentSlide = 0;
    let autoSlideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        currentSlide = (index + slides.length) % slides.length;

        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Event listeners
    if (prevBtn) prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoSlide();
        startAutoSlide();
    });

    if (nextBtn) nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoSlide();
        startAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            stopAutoSlide();
            startAutoSlide();
        });
    });

    // Start auto slide
    startAutoSlide();
}

// Mobile Menu
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mainNav = document.getElementById('main-nav');

    if (!menuBtn || !mainNav) return;

    menuBtn.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        menuBtn.querySelector('i').classList.toggle('fa-bars');
        menuBtn.querySelector('i').classList.toggle('fa-times');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!mainNav.contains(e.target) && !menuBtn.contains(e.target)) {
            mainNav.classList.remove('active');
            menuBtn.querySelector('i').classList.add('fa-bars');
            menuBtn.querySelector('i').classList.remove('fa-times');
        }
    });

    // Handle dropdown on mobile
    const dropdownItems = mainNav.querySelectorAll('.has-dropdown > a');
    dropdownItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                item.parentElement.classList.toggle('active');
            }
        });
    });
}

// Cart Sidebar
function initCartSidebar() {
    const cartBtn = document.getElementById('cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const closeCart = document.getElementById('close-cart');

    if (!cartBtn || !cartSidebar) return;

    function openCart() {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCartSidebar() {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        openCart();
    });

    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);

    // Close with escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeCartSidebar();
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    if (!backToTop) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Product Cards
function initProductCards() {
    renderFeaturedProducts();
    renderBestSellers();
}

function renderFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    const products = getFeaturedProducts().slice(0, 8);
    container.innerHTML = products.map(product => createProductCard(product)).join('');

    // Update favorites UI after rendering
    if (window.favorites) {
        window.favorites.updateFavoritesUI();
    }
}

function renderBestSellers() {
    const container = document.getElementById('best-sellers');
    if (!container) return;

    const products = getBestSellers().slice(0, 8);
    container.innerHTML = products.map(product => createProductCard(product)).join('');

    // Update favorites UI after rendering
    if (window.favorites) {
        window.favorites.updateFavoritesUI();
    }
}

function createProductCard(product) {
    const isFavorite = window.favorites && window.favorites.isFavorite(product.id);

    return `
        <div class="product-card fade-in">
            ${product.badge ? `<span class="product-badge ${product.badge}">${product.badge === 'sale' ? 'Oferta' : 'Novo'}</span>` : ''}
            <div class="product-actions">
                <button class="product-action-btn favorite-btn ${isFavorite ? 'active' : ''}" data-id="${product.id}" title="Adicionar aos favoritos">
                    <i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <button class="product-action-btn quick-view-btn" data-id="${product.id}" title="Visualização rápida">
                    <i class="fas fa-eye"></i>
                </button>
            </div>
            <div class="product-image">
                ${product.image
                    ? `<img src="${product.image}" alt="${product.name}">`
                    : `<i class="${product.icon}"></i>`
                }
            </div>
            <div class="product-info">
                <span class="product-category">${product.categoryName}</span>
                <h3 class="product-name">
                    <a href="pages/produto.html?id=${product.id}">${product.name}</a>
                </h3>
                <div class="product-rating">
                    ${generateStars(product.rating)}
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
                    <span class="price-current">${formatPrice(product.price)}</span>
                </div>
                <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                    <i class="fas fa-shopping-cart"></i> Adicionar
                </button>
            </div>
        </div>
    `;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let stars = '';
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    return stars;
}

// Dropdowns
function initDropdowns() {
    // Handle favorite button clicks
    document.addEventListener('click', (e) => {
        if (e.target.closest('.favorite-btn')) {
            const btn = e.target.closest('.favorite-btn');
            const productId = parseInt(btn.dataset.id);

            if (window.favorites) {
                const isFavorite = window.favorites.toggle(productId);
                btn.classList.toggle('active', isFavorite);
                btn.innerHTML = `<i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>`;
            }
        }
    });

    // Handle quick view button clicks
    document.addEventListener('click', (e) => {
        if (e.target.closest('.quick-view-btn')) {
            const btn = e.target.closest('.quick-view-btn');
            const productId = parseInt(btn.dataset.id);
            // Redirect to product page (could implement modal later)
            window.location.href = `pages/produto.html?id=${productId}`;
        }
    });
}

// Search
function initSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    if (!searchInput) return;

    function performSearch() {
        const query = searchInput.value.trim();
        if (query) {
            window.location.href = `pages/produtos.html?busca=${encodeURIComponent(query)}`;
        }
    }

    searchBtn?.addEventListener('click', performSearch);

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

// Newsletter
function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;

        if (email) {
            // Save to localStorage (in real app would send to server)
            const subscribers = JSON.parse(localStorage.getItem('petvidamansa_newsletter') || '[]');
            if (!subscribers.includes(email)) {
                subscribers.push(email);
                localStorage.setItem('petvidamansa_newsletter', JSON.stringify(subscribers));
            }

            // Show success message
            showToast('E-mail cadastrado com sucesso! Você receberá nossas ofertas.', 'success');
            form.reset();
        }
    });
}

// Products Page
function initProductsPage() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    // Get URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('categoria');
    const search = urlParams.get('busca');
    const sort = urlParams.get('ordenar');
    const onSale = urlParams.get('ofertas') === 'true';

    // Build filters
    const filters = {};
    if (category) filters.category = category;
    if (sort) filters.sortBy = sort;
    if (onSale) filters.onSale = true;

    // Get filtered products
    let filteredProducts = search ? searchProducts(search) : filterProducts(filters);

    // Update products count
    const countElement = document.getElementById('products-count');
    if (countElement) {
        countElement.textContent = `${filteredProducts.length} produtos encontrados`;
    }

    // Render products
    renderProductsGrid(filteredProducts, productsGrid);

    // Initialize filters
    initFilters(productsGrid);

    // Initialize view toggle
    initViewToggle(productsGrid);

    // Initialize sort
    initSort(productsGrid);
}

function renderProductsGrid(products, container) {
    if (products.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px;">
                <i class="fas fa-search" style="font-size: 60px; color: #ddd; margin-bottom: 20px; display: block;"></i>
                <h3>Nenhum produto encontrado</h3>
                <p style="color: #666; margin-bottom: 20px;">Tente ajustar os filtros ou fazer uma nova busca.</p>
                <a href="produtos.html" class="btn btn-primary">Ver todos os produtos</a>
            </div>
        `;
        return;
    }

    container.innerHTML = products.map(product => createProductCard(product)).join('');

    // Update favorites UI
    if (window.favorites) {
        window.favorites.updateFavoritesUI();
    }
}

function initFilters(productsGrid) {
    const filterForm = document.getElementById('filters-form');
    if (!filterForm) return;

    const applyBtn = filterForm.querySelector('.apply-filters');
    const clearBtn = filterForm.querySelector('.clear-filters');

    applyBtn?.addEventListener('click', () => {
        const formData = new FormData(filterForm);
        const filters = {};

        // Get selected categories
        const categories = formData.getAll('category');
        if (categories.length > 0) {
            filters.categories = categories;
        }

        // Get price range
        const minPrice = parseFloat(formData.get('min-price'));
        const maxPrice = parseFloat(formData.get('max-price'));
        if (minPrice) filters.minPrice = minPrice;
        if (maxPrice) filters.maxPrice = maxPrice;

        // Apply filters
        let filteredProducts = window.products.filter(product => {
            if (filters.categories && filters.categories.length > 0) {
                if (!filters.categories.includes(product.pet) &&
                    !filters.categories.includes(product.category)) {
                    return false;
                }
            }
            if (filters.minPrice && product.price < filters.minPrice) return false;
            if (filters.maxPrice && product.price > filters.maxPrice) return false;
            return true;
        });

        renderProductsGrid(filteredProducts, productsGrid);

        // Update count
        const countElement = document.getElementById('products-count');
        if (countElement) {
            countElement.textContent = `${filteredProducts.length} produtos encontrados`;
        }
    });

    clearBtn?.addEventListener('click', () => {
        filterForm.reset();
        renderProductsGrid(window.products, productsGrid);

        const countElement = document.getElementById('products-count');
        if (countElement) {
            countElement.textContent = `${window.products.length} produtos encontrados`;
        }
    });
}

function initViewToggle(productsGrid) {
    const gridBtn = document.querySelector('.view-btn.grid');
    const listBtn = document.querySelector('.view-btn.list');

    gridBtn?.addEventListener('click', () => {
        productsGrid.classList.remove('list-view');
        gridBtn.classList.add('active');
        listBtn?.classList.remove('active');
    });

    listBtn?.addEventListener('click', () => {
        productsGrid.classList.add('list-view');
        listBtn.classList.add('active');
        gridBtn?.classList.remove('active');
    });
}

function initSort(productsGrid) {
    const sortSelect = document.getElementById('sort-select');
    if (!sortSelect) return;

    sortSelect.addEventListener('change', () => {
        const sortBy = sortSelect.value;
        const filteredProducts = filterProducts({ sortBy });
        renderProductsGrid(filteredProducts, productsGrid);
    });
}

// Toast Notification Helper
function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = message;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 10);

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Export showToast for global use
window.showToast = showToast;
