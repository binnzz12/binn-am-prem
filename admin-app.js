class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Terjadi kesalahan</h1>
            <button onClick={() => window.location.reload()} className="btn-primary">Muat Ulang</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function AdminApp() {
  try {
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);

    return (
      <div className="min-h-screen" data-name="admin-app" data-file="admin-app.js">
        {!isLoggedIn ? (
          <AdminLogin onLogin={() => setIsLoggedIn(true)} />
        ) : (
          <AdminDashboard onLogout={() => setIsLoggedIn(false)} />
        )}
      </div>
    );
  } catch (error) {
    console.error('AdminApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <AdminApp />
  </ErrorBoundary>
);