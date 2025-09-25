// Responsive navbar toggle
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Product data (placeholder)
    const products = [
        {
            name: "Classic White Tee",
            price: "$29",
            img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80"
        },
        {
            name: "Denim Jacket",
            price: "$89",
            img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80"
        },
        {
            name: "Summer Dress",
            price: "$59",
            img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
        },
        {
            name: "Black Hoodie",
            price: "$49",
            img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
        }
    ];

    const productsGrid = document.getElementById('products-grid');
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img class="product-img" src="${product.img}" alt="${product.name}">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">${product.price}</div>
                <button class="add-cart-btn">Add to Cart</button>
            </div>
        `;
        productsGrid.appendChild(card);
    });

    // Add to Cart button effect
    productsGrid.addEventListener('click', e => {
        if (e.target.classList.contains('add-cart-btn')) {
            e.target.textContent = "Added!";
            setTimeout(() => {
                e.target.textContent = "Add to Cart";
            }, 1200);
        }
    });
});