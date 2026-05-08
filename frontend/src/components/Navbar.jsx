import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Button from './Button';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const isDashboard = location.pathname === '/dashboard';

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 z-50 w-full flex justify-center pt-6 px-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-4xl glass-panel rounded-2xl px-4 py-2 flex items-center justify-between shadow-2xl">
        <Link to="/" className="flex items-center gap-3 group px-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-navy-900 font-bold shadow-[0_0_15px_rgba(245,158,11,0.4)] group-hover:scale-105 transition-transform">
            K
          </div>
          <span className="font-serif font-bold text-lg text-white tracking-wide">Konvergence</span>
        </Link>

        {/* Centered Desktop Links */}
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          <Link to="/" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Home</Link>
          <a href="#features" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">How it Works</a>
        </div>

        <div className="flex items-center gap-3">
          {token ? (
            <>
              {!isDashboard && (
                <Link to="/dashboard" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors hidden sm:block px-2">
                  Dashboard
                </Link>
              )}
              <Button variant="ghost" onClick={handleLogout} className="text-sm px-4 py-2">
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-medium text-zinc-300 hover:text-white transition-colors hidden sm:block px-2">
                Log in
              </Link>
              <Button variant="primary" onClick={() => navigate('/signup')} className="text-sm px-5 py-2">
                Get Started
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
