import React from 'react';
import { Link } from 'react-router-dom';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center p-4 sm:p-8 relative overflow-hidden bg-grid-pattern">
      {/* Cinematic ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="w-full max-w-[460px] z-10">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col items-center">
          
          <Link to="/" className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-navy-900 font-bold text-2xl shadow-[0_0_20px_rgba(245,158,11,0.3)] mb-8 hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-navy-900">
            K
          </Link>
          
          <div className="text-center mb-10 w-full">
            <h1 className="text-3xl font-serif font-bold text-white tracking-tight mb-3">{title}</h1>
            {subtitle && <p className="text-zinc-400 text-sm leading-relaxed">{subtitle}</p>}
          </div>
          
          <div className="w-full">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
