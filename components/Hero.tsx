import React from 'react';
import { ChevronRight } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-stone-950">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center opacity-40"
        ></div>
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-transparent to-stone-950/90"></div>
      </div>

      {/* Smoke Animation Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10 opacity-30">
        {[...Array(5)].map((_, i) => (
          <div 
            key={i}
            className="absolute bottom-0 w-64 h-64 bg-stone-500 rounded-full blur-[80px] animate-smoke-rise"
            style={{
              left: `${20 + i * 20}%`,
              animationDelay: `${i * 1.5}s`,
              animationDuration: `${8 + i}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto animate-fade-in">
        <p className="text-amber-500 tracking-[0.3em] uppercase text-sm mb-4 font-semibold">Est. 2024 • Fire & Flavor</p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-stone-100 mb-6 gold-glow">
          Taste the <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-700">Inferno</span>
        </h1>
        <p className="text-stone-300 text-lg md:text-xl font-light italic mb-10 max-w-2xl mx-auto leading-relaxed">
          Where prime cuts meet ancient smoking techniques. Experience the artistry of fire, wood, and time.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button 
            onClick={onCtaClick}
            className="group relative px-8 py-4 bg-amber-700/20 border border-amber-600 text-amber-100 font-serif text-lg overflow-hidden transition-all hover:bg-amber-600 hover:text-white hover:shadow-[0_0_20px_rgba(245,158,11,0.4)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Menu <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
