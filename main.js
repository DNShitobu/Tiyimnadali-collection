// Cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Products data
const products = [
    {
        id: 1,
        name: "Bola – Sleeveless Fugu Batakari Smock",
        category: "Men",
        price: 807.50,
        originalPrice: 850.00,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500",
        badge: "-5%"
    },
    {
        id: 2,
        name: "Ata – Sleeveless Fugu Batakari Smock",
        category: "Men",
        price: 807.50,
        originalPrice: 850.00,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500",
        badge: "-5%"
    },
    {
        id: 3,
        name: "Gumdi – Northern Sleeveless Batakari Smock",
        category: "Men",
        price: 807.50,
        originalPrice: 850.00,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500",
        badge: "-5%"
    },
    {
        id: 4,
        name: "Suglo – Ladies Smock Top",
        category: "Women",
        price: 280.00,
        originalPrice: 350.00,
        image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500",
        badge: "-20%"
    },
    {
        id: 5,
        name: "Yerda – Ladies Smock Top",
        category: "Women",
        price: 280.00,
        originalPrice: 350.00,
        image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500",
        badge: "-20%"
    },
    {
        id: 6,
        name: "Sando – Ladies Smock Top",
        category: "Women",
        price: 280.00,
        originalPrice: 350.00,
        image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500",
        badge: "-20%"
    },
    {
        id: 7,
        name: "Wumda – Ladies Smock Top",
        category: "Women",
        price: 280.00,
        originalPrice: 350.00,
        image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500",
        badge: "-20%"
    },
    {
        id: 8,
        name: "Yurizaa – Ladies Smock Top",
        category: "Women",
        price: 280.00,
        originalPrice: 350.00,
        image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=500",
        badge: "-20%"
    },
    {
        id: 9,
        name: "Bold and Beautiful Red Luxury Fascinator",
        category: "Accessories",
        price: 224.00,
        originalPrice: 280.00,
        image: "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?w=500",
        badge: "-20%"
    },
    {
        id: 10,
        name: "Royal Grace Era Luxury Fascinator",
        category: "Accessories",
        price: 240.00,
        originalPrice: 300.00,
        image: "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?w=500",
        badge: "-20%"
    },
    {
        id: 11,
        name: "Vintage Charm Luxury Fascinator",
        category: "Accessories",
        price: 336.00,
        originalPrice: 480.00,
        image: "https://images.unsplash.com/photo-1515347619252-60a6bf4fffce?w=500",
        badge: "-30%"
    },
    {
        id: 12,
        name: "Xalbaldora – Vibrant African Smock Sleeve Dress",
        category: "Women",
        price: 840.00,
        originalPrice: 1200.00,
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500",
        badge: "-30%"
    }
];

// Render products on home page
function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button onclick="addToWishlist(${product.id})" title="Add to Wishlist">♥</button>
                    <button onclick="viewProduct(${product.id})" title="Quick View">👁</button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    <span class="current">₵${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original">₵${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <button class="product-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

// Add to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();
    showNotification('Product added to cart!');
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart();
}

// Update cart quantity
function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = parseInt(quantity);
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCart();
        }
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update cart count in header
function updateCartCount() {
    const countElement = document.querySelector('.cart-count');
    if (countElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        countElement.textContent = totalItems;
    }
}

// Render cart page
function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartEmpty = document.getElementById('cart-empty');
    const cartContent = document.getElementById('cart-content');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartTotal = document.getElementById('cart-total');

    if (!cartItems) return;

    if (cart.length === 0) {
        if (cartEmpty) cartEmpty.style.display = 'block';
        if (cartContent) cartContent.style.display = 'none';
        return;
    }

    if (cartEmpty) cartEmpty.style.display = 'none';
    if (cartContent) cartContent.style.display = 'block';

    cartItems.innerHTML = cart.map(item => `
        <tr>
            <td>
                <div class="cart-product">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <h4>${item.name}</h4>
                        <p>${item.category}</p>
                    </div>
                </div>
            </td>
            <td>₵${item.price.toFixed(2)}</td>
            <td>
                <input type="number" class="quantity-input" value="${item.quantity}" 
                    onchange="updateQuantity(${item.id}, this.value)" min="1">
            </td>
            <td>₵${(item.price * item.quantity).toFixed(2)}</td>
            <td>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">✕</button>
            </td>
        </tr>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal;

    if (cartSubtotal) cartSubtotal.textContent = `₵${subtotal.toFixed(2)}`;
    if (cartTotal) cartTotal.textContent = `₵${total.toFixed(2)}`;
}

// Add to wishlist
function addToWishlist(productId) {
    showNotification('Added to wishlist!');
}

// View product
function viewProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #F68B1F;
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 2000);
}

// Get URL parameter
function getUrlParameter(name) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}

// Render product detail page
function renderProductDetail() {
    const productId = parseInt(getUrlParameter('id'));
    const product = products.find(p => p.id === productId);

    if (!product) return;

    const container = document.getElementById('product-detail');
    if (!container) return;

    container.innerHTML = `
        <div class="product-detail-grid">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <p class="product-detail-category">${product.category}</p>
                <h1>${product.name}</h1>
                <div class="product-detail-price">
                    <span class="current">₵${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original">₵${product.originalPrice.toFixed(2)}</span>` : ''}
                </div>
                <p class="product-detail-desc">
                    Elevate your wardrobe with this stunning African-inspired piece. 
                    Expertly crafted with premium materials and authentic African prints. 
                    Perfect for any occasion - from casual outings to formal events.
                </p>
                <div class="product-detail-options">
                    <div class="form-group">
                        <label>Size</label>
                        <select id="product-size">
                            <option value="S">Small</option>
                            <option value="M">Medium</option>
                            <option value="L">Large</option>
                            <option value="XL">Extra Large</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Quantity</label>
                        <input type="number" id="product-quantity" value="1" min="1">
                    </div>
                </div>
                <button class="btn" onclick="addToCartFromDetail(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
}

function addToCartFromDetail(productId) {
    const quantity = parseInt(document.getElementById('product-quantity').value) || 1;
    const product = products.find(p => p.id === productId);
    if (!product) return;

    for (let i = 0; i < quantity; i++) {
        addToCart(productId);
    }
}

// Render checkout
function renderCheckout() {
    const orderItems = document.getElementById('order-items');
    const orderSubtotal = document.getElementById('order-subtotal');
    const orderTotal = document.getElementById('order-total');

    if (!orderItems || cart.length === 0) return;

    orderItems.innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>₵${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal;

    if (orderSubtotal) orderSubtotal.textContent = `₵${subtotal.toFixed(2)}`;
    if (orderTotal) orderTotal.textContent = `₵${total.toFixed(2)}`;
}

// Checkout form submission
function handleCheckout(event) {
    event.preventDefault();

    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }

    const form = event.target;
    const formData = new FormData(form);

    const orderData = {
        customer: {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            city: formData.get('city'),
            country: formData.get('country')
        },
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        date: new Date().toISOString()
    };

    console.log('Order submitted:', orderData);
    
    cart = [];
    saveCart();
    updateCartCount();
    
    showNotification('Order placed successfully! Thank you for shopping with us.');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 2000);
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    
    if (document.getElementById('products-grid')) {
        renderProducts();
    }
    
    if (document.getElementById('cart-items')) {
        renderCart();
    }
    
    if (document.getElementById('product-detail')) {
        renderProductDetail();
    }
    
    if (document.getElementById('checkout-form')) {
        renderCheckout();
    }
});
