function Header({ onCartClick }) {
  try {
    const [cartCount, setCartCount] = React.useState(0);
    
    React.useEffect(() => {
      const updateCount = () => {
        const cart = CartUtils.getCart();
        setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
      };
      
      updateCount();
      window.addEventListener('cartUpdated', updateCount);
      return () => window.removeEventListener('cartUpdated', updateCount);
    }, []);
    
    return (
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-lg bg-[var(--primary-color)] flex items-center justify-center">
                <div className="icon-sparkles text-xl text-white"></div>
              </div>
              <span className="text-xl font-bold text-[var(--primary-color)]">Binn AM Prem</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#products" className="text-gray-700 hover:text-[var(--primary-color)] transition-colors">Produk</a>
              <a href="#features" className="text-gray-700 hover:text-[var(--primary-color)] transition-colors">Keunggulan</a>
              <a href="admin.html" className="text-gray-700 hover:text-[var(--primary-color)] transition-colors">Admin</a>
            </nav>
            
            <button onClick={onCartClick} className="relative btn-primary">
              <div className="flex items-center space-x-2">
                <div className="icon-shopping-cart text-lg"></div>
                <span>Keranjang</span>
              </div>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}
