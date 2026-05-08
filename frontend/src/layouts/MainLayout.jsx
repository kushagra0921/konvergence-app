import React from 'react';
import Navbar from '../components/Navbar';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-amber-500/30 relative overflow-hidden bg-grid-pattern">
      <Navbar />
      <main className="flex-1 flex flex-col z-10 pt-20">
        {children}
      </main>
    </div>
  );
};

export default MainLayout;
