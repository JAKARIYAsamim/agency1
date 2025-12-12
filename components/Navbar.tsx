import React from 'react';
import { Menu, Search, Mail } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 w-full z-40 px-6 py-6 lg:px-12 flex justify-between items-center mix-blend-difference text-myth-cream">
      <div className="flex items-center gap-6">
        <button className="hover:text-myth-gold transition-colors duration-300">
          <Menu className="w-6 h-6" />
        </button>
        <span className="hidden md:block font-cinzel text-xs tracking-[0.2em] opacity-70">
          DIGITAL ATELIER
        </span>
      </div>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <h1 className="font-cinzel font-bold text-2xl md:text-3xl tracking-[0.3em] text-myth-gold">
          OLYMPUS
        </h1>
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-myth-gold to-transparent opacity-50 mt-1"></div>
      </div>

      <div className="flex items-center gap-6">
        <button className="hover:text-myth-gold transition-colors duration-300">
          <Search className="w-5 h-5" />
        </button>
        <button className="hover:text-myth-gold transition-colors duration-300">
          <Mail className="w-5 h-5" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;