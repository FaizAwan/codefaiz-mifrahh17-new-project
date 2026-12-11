/* Front‑end: display products from localStorage */
const SAMPLE_PRODUCTS = [
    {
        id: 1,
        name: "Elegant Kurta – Blue",
        image: "https://via.placeholder.com/300x180?text=Kurta+Blue",
        price: 2950
    },
    {
        id: 2,
        name: "Classic Shirt – White",
        image: "https://via.placeholder.com/300x180?text=Shirt+White",
        price: 3100
    },
    {
        id: 3,
        name: "Stylish Jeans – Dark",
        image: "https://via.placeholder.com/300x180?text=Jeans+Dark",
        price: 2990
    }
];

// Initialize storage with sample data if empty
function initData() {
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(SAMPLE_PRODUCTS));
    }
}

function getProducts() {
    const data = localStorage.getItem('products');
    return data ? JSON.parse(data) : [];
}

function renderProducts() {
    const list = document.getElementById('product-list');
    const products = getProducts();
    list.innerHTML = '';
    products.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <div class="info">
                <h3>${p.name}</h3>
                <p>PKR ${p.price.toLocaleString()}</p>
            </div>
        `;
        list.appendChild(card);
    });
}

// Run on load
initData();
renderProducts();