// ============================================
// PET VIDA MANSA - Cart Functionality
// ============================================

class Cart {
    constructor() {
        this.items = this.loadCart();
        this.init();
    }

    init() {
        this.updateCartUI();
        this.bindEvents();
    }

    // Load cart from localStorage
    loadCart() {
        const saved = localStorage.getItem('petvidamansa_cart');
        return saved ? JSON.parse(saved) : [];
    }

    // Save cart to localStorage
    saveCart() {
        localStorage.setItem('petvidamansa_cart', JSON.stringify(this.items));
        this.updateCartUI();
    }

    // Add item to cart
    addItem(productId, quantity = 1) {
        const product = getProductById(productId);
        if (!product) return false;

        const existingItem = this.items.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                icon: product.icon,
                image: product.image,
                quantity: quantity
            });
        }

        this.saveCart();
        this.showToast(`${product.name} adicionado ao carrinho!`, 'success');
        return true;
    }

    // Remove item from cart
    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
    }

    // Update item quantity
    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    }

    // Increase item quantity
    increaseQuantity(productId) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            item.quantity++;
            this.saveCart();
        }
    }

    // Decrease item quantity
    decreaseQuantity(productId) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (item.quantity > 1) {
                item.quantity--;
                this.saveCart();
            } else {
                this.removeItem(productId);
            }
        }
    }

    // Get cart total
    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    // Get cart items count
    getItemsCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    // Clear cart
    clearCart() {
        this.items = [];
        this.saveCart();
    }

    // Update cart UI
    updateCartUI() {
        // Update cart count badge
        const cartCountElements = document.querySelectorAll('#cart-count');
        cartCountElements.forEach(el => {
            el.textContent = this.getItemsCount();
        });

        // Update cart total
        const cartTotalElements = document.querySelectorAll('#cart-total');
        cartTotalElements.forEach(el => {
            el.textContent = formatPrice(this.getTotal());
        });

        // Update cart items in sidebar
        this.renderCartSidebar();

        // Update cart page if exists
        this.renderCartPage();
    }

    // Render cart sidebar
    renderCartSidebar() {
        const cartItemsContainer = document.getElementById('cart-items');
        if (!cartItemsContainer) return;

        if (this.items.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="cart-empty">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Seu carrinho está vazio</p>
                </div>
            `;
            return;
        }

        cartItemsContainer.innerHTML = this.items.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    ${item.image
                        ? `<img src="${item.image}" alt="${item.name}">`
                        : `<i class="${item.icon}"></i>`
                    }
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn qty-minus" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="remove-item" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        // Bind events for cart items
        this.bindCartItemEvents();
    }

    // Render cart page
    renderCartPage() {
        const cartTableBody = document.getElementById('cart-table-body');
        if (!cartTableBody) return;

        if (this.items.length === 0) {
            cartTableBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 40px;">
                        <i class="fas fa-shopping-cart" style="font-size: 48px; color: #ddd; margin-bottom: 15px; display: block;"></i>
                        <p>Seu carrinho está vazio</p>
                        <a href="produtos.html" class="btn btn-primary" style="margin-top: 15px;">Continuar Comprando</a>
                    </td>
                </tr>
            `;
            return;
        }

        cartTableBody.innerHTML = this.items.map(item => `
            <tr data-id="${item.id}">
                <td>
                    <div class="cart-product">
                        <div class="cart-product-image">
                            ${item.image
                                ? `<img src="${item.image}" alt="${item.name}">`
                                : `<i class="${item.icon}"></i>`
                            }
                        </div>
                        <span class="cart-product-name">${item.name}</span>
                    </div>
                </td>
                <td>${formatPrice(item.price)}</td>
                <td>
                    <div class="cart-quantity">
                        <button class="qty-btn qty-minus" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn qty-plus" data-id="${item.id}">+</button>
                    </div>
                </td>
                <td>${formatPrice(item.price * item.quantity)}</td>
                <td>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');

        // Update summary
        const subtotalEl = document.getElementById('cart-subtotal');
        if (subtotalEl) subtotalEl.textContent = formatPrice(this.getTotal());

        const totalPageEl = document.getElementById('cart-total-page');
        if (totalPageEl) totalPageEl.textContent = formatPrice(this.getTotal());

        // Bind events
        this.bindCartItemEvents();
    }

    // Bind cart item events
    bindCartItemEvents() {
        // Remove item buttons
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                this.removeItem(id);
            });
        });

        // Quantity buttons
        document.querySelectorAll('.qty-minus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                this.decreaseQuantity(id);
            });
        });

        document.querySelectorAll('.qty-plus').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.dataset.id);
                this.increaseQuantity(id);
            });
        });
    }

    // Bind global events
    bindEvents() {
        // Add to cart buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.add-to-cart')) {
                const btn = e.target.closest('.add-to-cart');
                const productId = parseInt(btn.dataset.id);
                this.addItem(productId);
            }
        });
    }

    // Show toast notification
    showToast(message, type = 'success') {
        // Remove existing toast
        const existingToast = document.querySelector('.toast');
        if (existingToast) existingToast.remove();

        // Create toast
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = message;
        document.body.appendChild(toast);

        // Show toast
        setTimeout(() => toast.classList.add('show'), 10);

        // Hide and remove toast
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Favorites functionality
class Favorites {
    constructor() {
        this.items = this.loadFavorites();
        this.init();
    }

    init() {
        this.updateFavoritesUI();
    }

    loadFavorites() {
        const saved = localStorage.getItem('petvidamansa_favorites');
        return saved ? JSON.parse(saved) : [];
    }

    saveFavorites() {
        localStorage.setItem('petvidamansa_favorites', JSON.stringify(this.items));
        this.updateFavoritesUI();
    }

    toggle(productId) {
        const index = this.items.indexOf(productId);
        if (index > -1) {
            this.items.splice(index, 1);
        } else {
            this.items.push(productId);
        }
        this.saveFavorites();
        return this.isFavorite(productId);
    }

    isFavorite(productId) {
        return this.items.includes(productId);
    }

    updateFavoritesUI() {
        // Update favorites count
        const countElements = document.querySelectorAll('#favorites-count');
        countElements.forEach(el => {
            el.textContent = this.items.length;
        });

        // Update favorite buttons
        document.querySelectorAll('.favorite-btn').forEach(btn => {
            const productId = parseInt(btn.dataset.id);
            if (this.isFavorite(productId)) {
                btn.classList.add('active');
                btn.innerHTML = '<i class="fas fa-heart"></i>';
            } else {
                btn.classList.remove('active');
                btn.innerHTML = '<i class="far fa-heart"></i>';
            }
        });
    }
}

// Initialize cart and favorites
let cart, favorites;

document.addEventListener('DOMContentLoaded', () => {
    cart = new Cart();
    favorites = new Favorites();
});

// Export for global access
window.cart = cart;
window.favorites = favorites;
