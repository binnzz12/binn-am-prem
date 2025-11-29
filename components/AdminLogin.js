function AdminLogin({ onLogin }) {
  try {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');

    const handleLogin = (e) => {
      e.preventDefault();
      if (username === 'admin' && password === 'admin123') {
        onLogin();
      } else {
        setError('Username atau password salah!');
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center px-4" data-name="admin-login" data-file="components/AdminLogin.js">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-xl bg-[var(--primary-color)] flex items-center justify-center mx-auto mb-4">
              <div className="icon-lock text-3xl text-white"></div>
            </div>
            <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
            <p className="text-gray-600">Login untuk mengelola produk</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8">
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold mb-2">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                  placeholder="Masukkan username"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                  placeholder="Masukkan password"
                />
              </div>

              {error && (
                <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <button type="submit" className="btn-primary w-full">
                Login
              </button>
            </form>

            <div className="mt-6 text-center">
              <a href="index.html" className="text-[var(--primary-color)] hover:underline text-sm">
                Kembali ke Halaman Utama
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AdminLogin component error:', error);
    return null;
  }
}