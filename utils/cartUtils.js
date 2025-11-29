const CartUtils = {
  getCart: () => {
    const cart = localStorage.getItem('binnCart');
    return cart ? JSON.parse(cart) : [];
  },
  
  saveCart: (cart) => {
    localStorage.setItem('binnCart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cartUpdated'));
  },
  
  addToCart: (product) => {
    const cart = CartUtils.getCart();
    const existing = cart.find(item => item.id === product.id);
    
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }
    
    CartUtils.saveCart(cart);
  },
  
  removeFromCart: (productId) => {
    const cart = CartUtils.getCart().filter(item => item.id !== productId);
    CartUtils.saveCart(cart);
  },
  
  updateQuantity: (productId, quantity) => {
    const cart = CartUtils.getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      CartUtils.saveCart(cart);
    }
  },
  
  clearCart: () => {
    CartUtils.saveCart([]);
  },
  
  getTotal: () => {
    return CartUtils.getCart().reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },
  
  generateInvoice: () => {
    return 'ZPAY-' + Math.random().toString(36).substr(2, 9).toUpperCase();
  }
};