/* Admin panel: CRUD operations on products stored in localStorage */
function getProducts() {
    const data = localStorage.getItem('products');
    return data ? JSON.parse(data) : [];
}
function saveProducts(arr) {
    localStorage.setItem('products', JSON.stringify(arr));
}

/* Render table */
function renderTable() {
    const tbody = document.querySelector('#admin-table tbody');
    const products = getProducts();
    tbody.innerHTML = '';
    products.forEach((p, index) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${p.name}</td>
            <td><img src="${p.image}" alt="${p.name}"></td>
            <td>PKR ${p.price.toLocaleString()}</td>
            <td>
                <button class="action-btn edit-btn" data-id="${p.id}">Edit</button>
                <button class="action-btn delete-btn" data-id="${p.id}">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

/* Add product */
document.getElementById('add-product-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('add-name').value.trim();
    const image = document.getElementById('add-image').value.trim();
    const price = Number(document.getElementById('add-price').value);
    if (!name || !image || !price) return;

    const products = getProducts();
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({ id: newId, name, image, price });
    saveProducts(products);
    renderTable();
    e.target.reset();
});

/* Edit & Delete handlers */
document.querySelector('#admin-table tbody').addEventListener('click', e => {
    if (e.target.classList.contains('delete-btn')) {
        const id = Number(e.target.dataset.id);
        const filtered = getProducts().filter(p => p.id !== id);
        saveProducts(filtered);
        renderTable();
    } else if (e.target.classList.contains('edit-btn')) {
        const id = Number(e.target.dataset.id);
        const products = getProducts();
        const prod = products.find(p => p.id === id);
        if (!prod) return;

        const newName = prompt('New name:', prod.name);
        if (newName === null) return;
        const newImg = prompt('New image URL:', prod.image);
        if (newImg === null) return;
        const newPrice = prompt('New price (PKR):', prod.price);
        if (newPrice === null) return;

        prod.name = newName.trim() || prod.name;
        prod.image = newImg.trim() || prod.image;
        prod.price = Number(newPrice) || prod.price;

        saveProducts(products);
        renderTable();
    }
});

/* Initial render */
renderTable();