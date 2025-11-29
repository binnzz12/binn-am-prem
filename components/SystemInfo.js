function SystemInfo() {
  try {
    return (
      <section className="py-20 bg-gradient-to-br from-purple-50 to-white" data-name="system-info" data-file="components/SystemInfo.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Sistem Binn AM Prem</h2>
            <p className="text-xl text-gray-600">Platform modern dengan database terintegrasi GitHub</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-purple-100">
              <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center mb-4">
                <div className="icon-database text-2xl text-[var(--primary-color)]"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Database GitHub</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start space-x-2">
                  <div className="icon-check text-lg text-green-500 mt-0.5"></div>
                  <span>Data produk tersimpan otomatis di repositori GitHub</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="icon-check text-lg text-green-500 mt-0.5"></div>
                  <span>Sinkronisasi real-time dengan website</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="icon-check text-lg text-green-500 mt-0.5"></div>
                  <span>Lebih aman dan mudah dipantau</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="icon-check text-lg text-green-500 mt-0.5"></div>
                  <span>Mendukung update cepat tanpa gangguan</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm p-8 border border-pink-100">
              <div className="w-14 h-14 rounded-xl bg-pink-100 flex items-center justify-center mb-4">
                <div className="icon-settings text-2xl text-[var(--accent-color)]"></div>
              </div>
              <h3 className="text-2xl font-bold mb-4">Panel Admin</h3>
              <div className="space-y-4 text-gray-700">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm font-semibold text-gray-600 mb-2">Kredensial Login:</p>
                  <p className="font-mono text-sm">Username: <span className="font-bold">admin</span></p>
                  <p className="font-mono text-sm">Password: <span className="font-bold">admin123</span></p>
                </div>
                <ul className="space-y-2">
                  <li className="flex items-center space-x-2">
                    <div className="icon-plus text-lg text-blue-500"></div>
                    <span>Tambah produk baru</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="icon-pencil text-lg text-blue-500"></div>
                    <span>Edit harga & deskripsi</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="icon-trash-2 text-lg text-blue-500"></div>
                    <span>Hapus produk</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <div className="icon-list text-lg text-blue-500"></div>
                    <span>Kelola kategori</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <a href="admin.html" className="btn-primary inline-flex items-center space-x-2">
              <div className="icon-arrow-right text-lg"></div>
              <span>Akses Admin Panel</span>
            </a>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('SystemInfo component error:', error);
    return null;
  }
}