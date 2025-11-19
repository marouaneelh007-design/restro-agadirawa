import React from 'react';
import { Flame, Menu, Wine, Calendar } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setView: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: <Flame size={18} /> },
    { id: 'menu', label: 'The Menu', icon: <Menu size={18} /> },
    { id: 'sommelier', label: 'AI Sommelier', icon: <Wine size={18} /> },
    { id: 'reserve', label: 'Reservations', icon: <Calendar size={18} /> },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-amber-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setView('home')}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-amber-900 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.5)]">
              <Flame size={20} className="text-stone-900 fill-stone-900" />
            </div>
            <span className="text-2xl font-serif font-bold tracking-wider text-amber-50 gold-glow">
              OBSIDIAN <span className="text-amber-600">&</span> EMBER
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <div className="flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    currentView === item.id
                      ? 'text-amber-400 bg-stone-900 border border-amber-900/50 shadow-lg shadow-amber-900/20'
                      : 'text-stone-400 hover:text-amber-200 hover:bg-stone-900/50'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button (Simplified for this demo) */}
          <div className="md:hidden text-amber-500">
            <Menu />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
