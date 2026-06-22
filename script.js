function filterProducts() {
    const category = document.getElementById('catFilter').value;
    const search = document.getElementById('searchInput').value.toLowerCase();
    let products = getData('products');

    if(category !== 'all') products = products.filter(p => p.category === category);
    if(search) products = products.filter(p => p.title.toLowerCase().includes(search));

    renderProducts(products);
}