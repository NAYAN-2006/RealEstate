import React from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
// import Footer from './Footer';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#4B2E2B] via-[#6F4E37] to-[#2D1B13]">
      <Navigation />
      <main className="flex-1 pt-20 px-2 md:px-0">
        {children}
      </main>
      <Footer />
      {/* <Footer /> */}
    </div>
  );
};

export default Layout;

// Add this to your index.css or tailwind config for glassmorphism:
// .glass-card { background: rgba(255,255,255,0.12); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.18); } 