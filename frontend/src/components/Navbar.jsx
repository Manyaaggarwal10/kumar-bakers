import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="sticky top-0 z-40 bg-cream-100 border-b border-choc-800/10">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 py-3.5">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="text-2xl sm:text-3xl">🥐</span>
          <span className="font-display text-xl sm:text-2xl font-semibold text-choc-800 tracking-tight">
            Kumar Bakers
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {!isHome && (
            <Link
              to="/"
              className="hidden sm:inline-block text-sm font-semibold text-choc-700 hover:text-toffee-600 transition-colors px-3 py-2"
            >
              Home
            </Link>
          )}
          <Link
            to="/menu"
            className="hidden sm:inline-block text-sm font-semibold text-choc-700 hover:text-toffee-600 transition-colors px-3 py-2"
          >
            Menu
          </Link>
          <Link to="/admin/login" className="btn-primary text-sm px-4 py-2.5">
            <ShieldCheck size={16} strokeWidth={2.5} />
            <span>Admin Login</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
