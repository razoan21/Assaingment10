// Initial Data
const initialProducts = [
    { id: 1, title: "iPhone 13 Pro", category: "Electronics", price: 650, condition: "Excellent", image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&q=80&w=400", sellerId: 2, status: "available" },
    { id: 2, title: "Modern Sofa", category: "Furniture", price: 300, condition: "Good", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=400", sellerId: 2, status: "available" }
];

const initDB = () => {
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([
            { id: 1, name: "Admin", email: "admin@test.com", password: "123", role: "admin" },
            { id: 2, name: "John Seller", email: "seller@test.com", password: "123", role: "seller" },
            { id: 3, name: "Jane Buyer", email: "buyer@test.com", password: "123", role: "buyer" }
        ]));
    }
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(initialProducts));
    }
    if (!localStorage.getItem('orders')) localStorage.setItem('orders', JSON.stringify([]));
    if (!localStorage.getItem('cart')) localStorage.setItem('cart', JSON.stringify([]));
};

initDB();

