function Cart({ isOpen, onClose }) {
  try {
    const [cart, setCart] = React.useState([]);
    
    React.useEffect(() => {
      const updateCart = () => setCart(CartUtils.getCart());
      updateCart();
      window.addEventListener('cartUpdated', updateCart);
      return () => window.removeEventListener('cartUpdated', updateCart);
    }, []);
    
    const handleCheckout = () => {
      const invoice = CartUtils.generateInvoice();
      const total = CartUtils.getTotal();
      const items = cart.map(item => `${item.title} (x${item.quantity})`).join(', ');
      
      const message = `Halo, saya ingin memesan produk dengan detail berikut:\n\nProduk: ${items}\nTotal: Rp ${total.toLocaleString('id-ID')}\nMetode Pembayaran: Semua e-wallet tersedia\nInvoice: ${invoice}\n\nSaya akan melakukan pembayaran ke 085330105729.\nMohon konfirmasi pesanan saya.`;
      
      const whatsappUrl = `https://wa.me/6285330105729?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    };
    
    if (!isOpen) return null;
    
    return (
      <div className="fixed inset-0 z-50 overflow-hidden" data-name="cart" data-file="components/Cart.js">
        <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
          <div className="flex flex-col h-full">
            <div className="px-6 py-4 border-b flex items-center justify-between">
              <h2 className="text-2xl font-bold">Keranjang</h2>
              <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
                <div className="icon-x text-xl"></div>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <div className="icon-shopping-cart text-5xl text-gray-300 mb-4 mx-auto"></div>
                  <p className="text-gray-500">Keranjang masih kosong</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="font-bold">{item.title}</h3>
                          <p className="text-[var(--primary-color)] font-semibold">{item.price}</p>
                        </div>
                        <button onClick={() => CartUtils.removeFromCart(item.id)} className="text-red-500 hover:text-red-700">
                          <div className="icon-trash-2 text-lg"></div>
                        </button>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button onClick={() => CartUtils.updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 border rounded">-</button>
                        <span className="px-4">{item.quantity}</span>
                        <button onClick={() => CartUtils.updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 border rounded">+</button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {cart.length > 0 && (
              <div className="border-t px-6 py-4 space-y-4">
                <div className="flex justify-between items-center text-xl font-bold">
                  <span>Total:</span>
                  <span className="text-[var(--primary-color)]">Rp {CartUtils.getTotal().toLocaleString('id-ID')}</span>
                </div>
                <button onClick={handleCheckout} className="btn-primary w-full">
                  <div className="flex items-center justify-center space-x-2">
                    <div className="icon-message-circle text-lg"></div>
                    <span>Checkout via WhatsApp</span>
                  </div>
                </button>
                <p className="text-sm text-center text-gray-600">Pembayaran via e-wallet: 085330105729</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Cart component error:', error);
    return null;
  }
}