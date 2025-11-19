import React, { useEffect, useState } from 'react';
import { getSommelierPairing } from '../services/geminiService';
import { MenuItem, PairingResult } from '../types';
import { Wine, Loader2, X, Quote } from 'lucide-react';

interface SommelierProps {
  selectedItem: MenuItem | null;
  onClose: () => void;
}

const Sommelier: React.FC<SommelierProps> = ({ selectedItem, onClose }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PairingResult | null>(null);

  useEffect(() => {
    if (selectedItem) {
      setLoading(true);
      setResult(null);
      getSommelierPairing(selectedItem.name)
        .then(res => {
          setResult(res);
        })
        .finally(() => setLoading(false));
    }
  }, [selectedItem]);

  if (!selectedItem) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-stone-900 border border-amber-900/40 shadow-2xl shadow-amber-900/20 overflow-hidden">
        
        {/* Header */}
        <div className="bg-stone-950 p-6 border-b border-stone-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-900/20 rounded-full border border-amber-700/30">
              <Wine className="text-amber-500" size={24} />
            </div>
            <div>
              <h3 className="text-amber-50 font-serif text-xl">The AI Sommelier</h3>
              <p className="text-stone-500 text-xs uppercase tracking-widest">Pairing Expert</p>
            </div>
          </div>
          <button onClick={onClose} className="text-stone-500 hover:text-stone-300 transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="mb-8 text-center">
            <p className="text-stone-400 text-sm mb-2">Selected Dish</p>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">{selectedItem.name}</h2>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <Loader2 className="animate-spin text-amber-600" size={40} />
              <p className="text-stone-400 font-light italic animate-pulse">Consulting the cellar...</p>
            </div>
          ) : result ? (
            <div className="space-y-8 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Wine */}
                <div className="bg-stone-950/50 p-6 border-l-2 border-red-900">
                  <p className="text-red-800/80 text-xs font-bold uppercase tracking-widest mb-2">Wine Selection</p>
                  <p className="text-stone-200 font-serif text-lg">{result.wine}</p>
                </div>

                {/* Whiskey */}
                <div className="bg-stone-950/50 p-6 border-l-2 border-amber-600">
                  <p className="text-amber-700/80 text-xs font-bold uppercase tracking-widest mb-2">Spirit Selection</p>
                  <p className="text-stone-200 font-serif text-lg">{result.whiskey}</p>
                </div>
              </div>

              {/* Notes */}
              <div className="relative mt-8 pt-6 border-t border-stone-800">
                <Quote className="absolute top-6 left-0 text-stone-700 transform -translate-y-1/2 -translate-x-2 opacity-30" size={40} />
                <p className="text-stone-300 italic font-light leading-relaxed pl-8 border-l border-stone-700">
                  "{result.notes}"
                </p>
              </div>
            </div>
          ) : (
             <p className="text-center text-red-400">Unable to retrieve pairing suggestions.</p>
          )}
        </div>

        {/* Footer Action */}
        <div className="bg-stone-950 p-4 flex justify-center">
          <button onClick={onClose} className="text-sm text-stone-500 hover:text-amber-500 transition-colors uppercase tracking-widest">
            Close Recommendation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sommelier;
