function Footer() {
  try {
    return (
      <footer className="bg-gray-900 text-white py-12" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[var(--primary-color)] flex items-center justify-center">
                  <div className="icon-sparkles text-xl text-white"></div>
                </div>
                <span className="text-xl font-bold">Binn AM Prem</span>
              </div>
              <p className="text-gray-400">Solusi terbaik untuk aplikasi editing premium dengan harga terjangkau.</p>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Menu</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#products" className="hover:text-white transition-colors">Produk</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Keunggulan</a></li>
                <li><a href="admin.html" className="hover:text-white transition-colors">Admin Panel</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Sistem</h3>
              <p className="text-gray-400 mb-2">Database terhubung dengan GitHub</p>
              <p className="text-gray-400 text-sm">Data aman, sinkron otomatis, mudah dipantau</p>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Pembayaran</h3>
              <p className="text-gray-400 mb-2">Semua e-wallet tersedia</p>
              <p className="text-white font-mono text-lg">085330105729</p>
              <p className="text-gray-400 text-sm mt-2">Dana, OVO, GoPay, ShopeePay, LinkAja</p>
            </div>
            
            <div>
              <h3 className="font-bold mb-4">Kontak</h3>
              <p className="text-gray-400 mb-2">Cek link lengkapnya di bio!</p>
              <p className="text-gray-400">Fast response & siap membantu</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Binn AM Prem. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}