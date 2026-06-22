// Cart Logic
const addToCart = (productId) => {
    const cart = getData('cart');
    const products = getData('products');
    const item = products.find(p => p.id === productId);
    
    cart.push({...item, cartId: Date.now()});
    setData('cart', cart);
    alert('Added to Cart!');
};

// Payment Simulation
const processPayment = (e) => {
    e.preventDefault();
    const cart = getData('cart');
    const user = getData('currentUser');
    
    const newOrder = {
        orderId: 'TXN-' + Math.floor(Math.random() * 1000000),
        items: cart,
        total: cart.reduce((sum, item) => sum + item.price, 0),
        status: 'Paid',
        date: new Date().toLocaleDateString()
    };

    const orders = getData('orders');
    orders.push(newOrder);
    setData('orders', orders);
    setData('cart', []); // Clear cart
    
    window.location.href = 'payment-success.html?txn=' + newOrder.orderId;
};