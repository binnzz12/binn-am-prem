function Hero() {
  try {
    return (
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-white py-20" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm mb-6">
              <div className="icon-zap text-lg text-[var(--primary-color)]"></div>
              <span className="text-sm font-semibold text-[var(--primary-color)]">Proses Cepat 1-10 Menit</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Alight Motion & CapCut Premium
            </h1>
            
            <p className="text-xl text-gray-600 mb-8">
              Dapatkan aplikasi editing premium tanpa watermark dengan harga super terjangkau. 
              Semua fitur terbuka, cocok untuk edit jedag jedug, cinematic, dan konten viral!
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="#products" className="btn-primary w-full sm:w-auto">
                <div className="flex items-center justify-center space-x-2">
                  <span>Lihat Produk</span>
                  <div className="icon-arrow-right text-lg"></div>
                </div>
              </a>
              <a href="#features" className="px-6 py-3 rounded-lg font-semibold border-2 border-[var(--primary-color)] text-[var(--primary-color)] hover:bg-[var(--secondary-color)] transition-all w-full sm:w-auto">
                Kenapa Pilih Kami?
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}