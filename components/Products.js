function Products() {
  try {
    const products = [
      {
        id: 'alight-motion-premium',
        icon: 'wand-sparkles',
        title: 'Alight Motion Premium',
        features: [
          'Tanpa watermark',
          'Semua efek, preset & font premium',
          'Motion blur & color grading lengkap',
          'Export HD sampai 4K',
          'Cocok untuk jedag jedug & cinematic'
        ],
        price: 'Rp 15.000',
        priceValue: 15000
      },
      {
        id: 'capcut-premium',
        icon: 'video',
        title: 'CapCut Premium',
        features: [
          'No watermark',
          'Semua template premium unlock',
          'Akses efek & filter eksklusif',
          'Export kualitas tinggi',
          'Perfect untuk TikTok & Reels'
        ],
        price: 'Rp 12.000',
        priceValue: 12000
      }
    ];

    return (
      <section id="products" className="py-20 bg-white" data-name="products" data-file="components/Products.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Produk Premium Kami</h2>
            <p className="text-xl text-gray-600">Pilih paket yang sesuai dengan kebutuhan editing kamu</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {products.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Products component error:', error);
    return null;
  }
}