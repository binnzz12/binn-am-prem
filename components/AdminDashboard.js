function AdminDashboard({ onLogout }) {
  try {
    const [products, setProducts] = React.useState([
      { id: 1, name: 'Alight Motion Premium', price: 15000, category: 'Video Editor' },
      { id: 2, name: 'CapCut Premium', price: 12000, category: 'Video Editor' }
    ]);
    const [showForm, setShowForm] = React.useState(false);

    return (
      <div className="min-h-screen" data-name="admin-dashboard" data-file="components/AdminDashboard.js">
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--primary-color)] flex items-center justify-center">
                  <div className="icon-sparkles text-xl text-white"></div>
                </div>
                <div>
                  <h1 className="text-xl font-bold">Admin Dashboard</h1>
                  <p className="text-sm text-gray-600">Kelola produk Binn AM Prem</p>
                </div>
              </div>
              <button onClick={onLogout} className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                Logout
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Daftar Produk</h2>
            <button onClick={() => setShowForm(!showForm)} className="btn-primary">
              <div className="flex items-center space-x-2">
                <div className="icon-plus text-lg"></div>
                <span>Tambah Produk</span>
              </div>
            </button>
          </div>

          {showForm && (
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h3 className="text-lg font-bold mb-4">Tambah Produk Baru</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <input type="text" placeholder="Nama Produk" className="px-4 py-2 border rounded-lg" />
                <input type="number" placeholder="Harga" className="px-4 py-2 border rounded-lg" />
                <input type="text" placeholder="Kategori" className="px-4 py-2 border rounded-lg" />
              </div>
              <div className="mt-4 flex space-x-2">
                <button className="btn-primary">Simpan</button>
                <button onClick={() => setShowForm(false)} className="px-6 py-3 rounded-lg border">Batal</button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Produk</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Harga</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Kategori</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium">{product.name}</td>
                    <td className="px-6 py-4">Rp {product.price.toLocaleString('id-ID')}</td>
                    <td className="px-6 py-4">{product.category}</td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800">
                          <div className="icon-pencil text-lg"></div>
                        </button>
                        <button className="text-red-600 hover:text-red-800">
                          <div className="icon-trash-2 text-lg"></div>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    );
  } catch (error) {
    console.error('AdminDashboard component error:', error);
    return null;
  }
}
