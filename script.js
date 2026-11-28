// Amazon Clone - Demo JavaScript
// BCA Student Practice: Cart functionality

let cartCount = 0;
let cartItems = [];

// Add to Cart functionality
function addToCart(name, price) {
    cartCount++;
    const item = { id: cartCount, name: name, price: price };
    cartItems.push(item);

    // Update cart badge
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.textContent = cartCount;
        badge.style.display = 'inline-block';
    }

    // Show confirmation
    showNotification(`${name} added to cart!`);

    console.log('Cart Items:', cartItems);
}

// Show notification popup
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #232f3e;
        color: #fff;
        padding: 12px 24px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        z-index: 1000;
        font-weight: bold;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// View Cart (demo)
function viewCart() {
    if (cartItems.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }

    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    const itemsList = cartItems.map(item => `• ${item.name} - $${item.price}`).join('\n');

    alert(`🛒 Your Cart (${cartItems.length} items):\n\n${itemsList}\n\nTotal: $${total.toFixed(2)}`);
}

// Search functionality
function searchProducts() {
    const input = document.getElementById('search-input');
    const query = input.value.toLowerCase().trim();
    const cards = document.querySelectorAll('.product-card');

    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        if (title.includes(query)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });

    showNotification(`Searching for: ${query || 'all products'}`);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    #cart-badge {
        display: none;
        background: #ffa41c;
        color: #000;
        border-radius: 50%;
        padding: 2px 8px;
        font-size: 0.8rem;
        font-weight: bold;
        margin-left: 5px;
    }
`;
document.head.appendChild(style);