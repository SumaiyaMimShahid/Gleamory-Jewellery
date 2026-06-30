let products = [
    { id: 1, name: "Celestial Moon Necklace", price: 245, category: "necklace", material: "gold", image: "https://picsum.photos/id/1015/600/600", description: "18k gold-plated with natural moonstone." },
    { id: 2, name: "Eternal Love Ring", price: 189, category: "ring", material: "gold", image: "https://picsum.photos/id/201/600/600", description: "Delicate band with brilliant cubic zirconia." },
    { id: 3, name: "Pearl Cascade Earrings", price: 135, category: "earring", material: "silver", image: "https://picsum.photos/id/301/600/600", description: "Freshwater pearls with sterling silver hooks." },
    { id: 4, name: "Golden Horizon Bracelet", price: 98, category: "bracelet", material: "gold", image: "https://picsum.photos/id/401/600/600", description: "Adjustable chain bracelet." },
    { id: 5, name: "Sapphire Whisper Necklace", price: 320, category: "necklace", material: "silver", image: "https://picsum.photos/id/106/600/600", description: "Genuine blue sapphire pendant." },
    { id: 6, name: "Minimal Hoop Earrings", price: 75, category: "earring", material: "gold", image: "https://picsum.photos/id/180/600/600", description: "Classic 18k gold plated hoops." }
];

let cart = [];
let currentProduct = null;

// Render Products
function renderProducts(filteredProducts) {
    const container = document.getElementById('products-grid');
    container.innerHTML = '';
    
    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div style="padding: 1.25rem;">
                <h3 style="margin-bottom: 0.5rem;">${product.name}</h3>
                <p style="color: #d4af37; font-weight: 600;">$${product.price}</p>
            </div>
        `;
        card.onclick = () => showProductModal(product);
        container.appendChild(card);
    });
}

// Show Modal
function showProductModal(product) {
    currentProduct = product;
    document.getElementById('modal-image').innerHTML = `<img src="${product.image}" alt="${product.name}">`;
    document.getElementById('modal-title').textContent = product.name;
    document.getElementById('modal-price').textContent = `$${product.price}`;
    document.getElementById('modal-description').textContent = product.description;
    document.getElementById('product-modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('product-modal').style.display = 'none';
}

// Cart Functions
function addCurrentToCart() {
    if (currentProduct) {
        addToCart(currentProduct);
        closeModal();
    }
}

function addToCart(product) {
    cart.push({...product});
    updateCartCount();
    
    const notif = document.createElement('div');
    notif.style.cssText = 'position:fixed; bottom:20px; left:50%; transform:translateX(-50%); background:#166534; color:white; padding:16px 24px; border-radius:50px; z-index:4000;';
    notif.textContent = `${product.name} added to cart`;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 1800);
}

function updateCartCount() {
    document.getElementById('cart-count').textContent = cart.length;
}

function renderCart() {
    const container = document.getElementById('cart-items');
    container.innerHTML = '';
    let subtotal = 0;

    cart.forEach((item, index) => {
        subtotal += item.price;
        const div = document.createElement('div');
        div.style.cssText = 'display:flex; gap:1rem; margin-bottom:1.5rem;';
        div.innerHTML = `
            <img src="${item.image}" width="70" height="70" style="object-fit:cover; border-radius:12px;">
            <div style="flex:1">
                <div style="display:flex; justify-content:space-between;">
                    <strong>${item.name}</strong>
                    <button onclick="removeFromCart(${index})" style="color:#e11d48; border:none; background:none;">×</button>
                </div>
                <p style="color:#666;">$${item.price}</p>
            </div>
        `;
        container.appendChild(div);
    });

    document.getElementById('cart-subtotal').textContent = `$${subtotal}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    renderCart();
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    if (sidebar.style.right === '0px') {
        sidebar.style.right = '-450px';
    } else {
        sidebar.style.right = '0';
        renderCart();
    }
}

function checkout() {
    if (cart.length === 0) return;
    alert(`Thank you for your purchase! Total: $${cart.reduce((a, b) => a + b.price, 0)}`);
    cart = [];
    updateCartCount();
    toggleCart();
}

// Filter Functions
function filterProducts(type) {
    document.querySelectorAll('.filters button').forEach(btn => btn.classList.remove('active'));
    
    if (type === 'all') {
        document.getElementById('filter-all').classList.add('active');
        renderProducts(products);
    } else {
        document.getElementById(`filter-${type}`).classList.add('active');
        const filtered = products.filter(p => p.material === type);
        renderProducts(filtered);
    }
}

function filterByCategory(category) {
    navigateTo('shop');
    const filtered = products.filter(p => p.category === category);
    renderProducts(filtered);
}

function navigateTo(section) {
    document.querySelectorAll('.section').forEach(sec => sec.style.display = 'none');
    document.getElementById(section).style.display = 'block';
    window.scrollTo(0, 0);
}

function toggleMobileMenu() {
    document.getElementById('mobile-menu').classList.toggle('active');
}

function toggleSearch() {
    const term = prompt("Search products:");
    if (term) {
        const filtered = products.filter(p => p.name.toLowerCase().includes(term.toLowerCase()));
        navigateTo('shop');
        renderProducts(filtered.length ? filtered : products);
    }
}

function subscribe() {
    const email = document.getElementById('newsletter-email').value;
    if (email) {
        alert("Thank you for subscribing!");
        document.getElementById('newsletter-email').value = '';
    }
}

// Initialize
window.onload = () => {
    renderProducts(products);
    document.getElementById('home').style.display = 'flex';
};