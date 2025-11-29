function ProductCard({ id, icon, title, features, price, priceValue }) {
  try {
    const handleAddToCart = () => {
      CartUtils.addToCart({ id, title, price, priceValue, icon });
    };
    
    return (
      <div className="card hover:shadow-xl transition-all duration-300" data-name="product-card" data-file="components/ProductCard.js">
        <div className="w-16 h-16 rounded-xl bg-[var(--secondary-color)] flex items-center justify-center mb-4">
          <div className={`icon-${icon} text-3xl text-[var(--primary-color)]`}></div>
        </div>
        
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        
        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start space-x-2">
              <div className="icon-check text-lg text-green-500 mt-0.5"></div>
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
        
        <div className="pt-4 border-t border-gray-100">
          <div className="text-3xl font-bold text-[var(--primary-color)] mb-4">
            {price}
          </div>
          <button onClick={handleAddToCart} className="btn-primary w-full">
            <div className="flex items-center justify-center space-x-2">
              <div className="icon-shopping-cart text-lg"></div>
              <span>Tambah ke Keranjang</span>
            </div>
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProductCard component error:', error);
    return null;
  }
}
