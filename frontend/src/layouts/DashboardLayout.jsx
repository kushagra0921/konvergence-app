import React from 'react';
import Navbar from '../components/Navbar';

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-grid-pattern">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none"></div>
      
      <Navbar />
      <main className="relative z-10 max-w-3xl mx-auto px-4 py-32 md:py-40">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
