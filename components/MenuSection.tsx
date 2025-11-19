import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category, MenuItem } from '../types';
import { Sparkles } from 'lucide-react';

interface MenuSectionProps {
  onPairingRequest: (item: MenuItem) => void;
}

const MenuSection: React.FC<MenuSectionProps> = ({ onPairingRequest }) => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.STEAKS);

  const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen bg-stone-950 py-24 px-4 sm:px-6 lg:px-8 relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-amber-50 mb-4">Culinary Masterpieces</h2>
          <div className="h-1 w-24 bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto"></div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {Object.values(Category).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-3 text-sm uppercase tracking-wider transition-all duration-300 border-b-2 ${
                activeCategory === cat
                  ? 'border-amber-500 text-amber-500'
                  : 'border-transparent text-stone-500 hover:text-stone-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="group relative bg-stone-900 border border-stone-800 hover:border-amber-700/50 transition-colors duration-500 overflow-hidden"
            >
              {/* Image */}
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 grayscale group-hover:grayscale-0" 
                />
                {item.featured && (
                  <div className="absolute top-4 right-4 z-20 bg-amber-600 text-white text-xs px-3 py-1 uppercase tracking-widest font-bold shadow-lg">
                    Signature
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="text-xl font-serif font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-amber-600 font-bold font-mono text-lg">${item.price}</span>
                </div>
                <p className="text-stone-400 text-sm leading-relaxed mb-6 h-16">
                  {item.description}
                </p>
                
                <button 
                  onClick={() => onPairingRequest(item)}
                  className="w-full py-3 border border-stone-700 text-stone-300 hover:border-amber-600 hover:text-amber-400 transition-all flex items-center justify-center gap-2 text-sm uppercase tracking-widest"
                >
                  <Sparkles size={14} /> Ask Sommelier
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuSection;
