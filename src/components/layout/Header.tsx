import React from 'react';
import { Search, ShoppingBag, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-charcoal-5 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="p-1 hover:bg-charcoal-5 rounded-full">
          <Menu className="w-6 h-6 text-charcoal-100" />
        </button>
        <Link to="/" className="text-xl font-bold text-charcoal-100 tracking-tight">
          OKER
        </Link>
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-1 hover:bg-charcoal-5 rounded-full">
          <Search className="w-6 h-6 text-charcoal-100" />
        </button>
        <button className="p-1 hover:bg-charcoal-5 rounded-full relative">
          <ShoppingBag className="w-6 h-6 text-charcoal-100" />
          <span className="absolute top-0 right-0 w-2 h-2 bg-rust-100 rounded-full"></span>
        </button>
      </div>
    </header>
  );
};
