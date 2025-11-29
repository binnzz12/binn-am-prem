function Features() {
  try {
    const features = [
      { icon: 'zap', title: 'Proses Cepat', desc: 'Hanya 1-10 menit langsung aktif' },
      { icon: 'shield-check', title: 'Aman & Bergaransi', desc: 'Dijamin aman dan ada garansi' },
      { icon: 'wallet', title: 'Harga Terjangkau', desc: 'Harga ramah di kantong' },
      { icon: 'message-circle', title: 'Fast Response', desc: 'Admin siap membantu 24/7' },
      { icon: 'users', title: 'Support Penuh', desc: 'Bantuan sampai akun berhasil' },
      { icon: 'star', title: 'Kualitas Terbaik', desc: 'Produk premium berkualitas tinggi' },
      { icon: 'database', title: 'Database GitHub', desc: 'Data tersimpan aman & sinkron otomatis' },
      { icon: 'lock', title: 'Sistem Admin', desc: 'Kelola produk dengan mudah' }
    ];

    return (
      <section id="features" className="py-20 bg-[var(--surface)]" data-name="features" data-file="components/Features.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Kenapa Beli di Binn AM Prem?</h2>
            <p className="text-xl text-gray-600">Keunggulan yang membuat kami berbeda</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4 mx-auto">
                  <div className={`icon-${feature.icon} text-2xl text-[var(--primary-color)]`}></div>
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}