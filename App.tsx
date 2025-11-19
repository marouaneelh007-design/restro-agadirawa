import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import ReservationForm from './components/ReservationForm';
import Sommelier from './components/Sommelier';
import { MenuItem } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('home');
  const [sommelierTarget, setSommelierTarget] = useState<MenuItem | null>(null);

  const handlePairingRequest = (item: MenuItem) => {
    setSommelierTarget(item);
  };

  const closeSommelier = () => {
    setSommelierTarget(null);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Hero onCtaClick={() => setCurrentView('menu')} />;
      case 'menu':
        return <MenuSection onPairingRequest={handlePairingRequest} />;
      case 'sommelier':
        // If accessed directly from nav, show menu to pick item, or a specific "Talk to AI" interface
        // For this demo, we'll redirect to menu with a hint or show the menu directly
        return <MenuSection onPairingRequest={handlePairingRequest} />;
      case 'reserve':
        return <ReservationForm />;
      default:
        return <Hero onCtaClick={() => setCurrentView('menu')} />;
    }
  };

  return (
    <div className="bg-stone-950 text-stone-200 min-h-screen font-sans selection:bg-amber-900 selection:text-white">
      <Navbar currentView={currentView} setView={setCurrentView} />
      
      <main>
        {renderView()}
      </main>

      {sommelierTarget && (
        <Sommelier 
          selectedItem={sommelierTarget} 
          onClose={closeSommelier} 
        />
      )}

      <footer className="bg-black border-t border-stone-900 py-12 text-center">
        <p className="font-serif text-amber-700 text-xl font-bold tracking-wider mb-4">OBSIDIAN & EMBER</p>
        <p className="text-stone-600 text-xs uppercase tracking-widest">
          123 Smoked Oak Avenue, Culinary District
        </p>
        <p className="text-stone-700 text-xs mt-8">
          © {new Date().getFullYear()} Obsidian & Ember. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default App;
