
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureArchitecture from './components/FeatureArchitecture';
import BentoGrid from './components/BentoGrid';
import TestimonialsMasonry from './components/TestimonialsMasonry';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import DesignPRD from './components/DesignPRD';
import { GRID_TEXTURE } from './constants';

const App: React.FC = () => {
  const [showPRD, setShowPRD] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-white/10 relative">
      {GRID_TEXTURE}
      
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        
        <div id="features" className="max-w-screen-xl mx-auto px-6 py-24 space-y-32">
          <FeatureArchitecture />
          <BentoGrid />
        </div>

        <div id="testimonials" className="bg-[#050505] py-24 border-y border-white/5">
           <TestimonialsMasonry />
        </div>

        <div id="pricing" className="max-w-screen-xl mx-auto px-6 py-24">
          <Pricing />
        </div>
      </main>

      <Footer />

      {/* Internal Tooling: PRD View */}
      <button 
        onClick={() => setShowPRD(!showPRD)}
        className="fixed bottom-6 right-6 z-[100] bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-full text-[10px] uppercase tracking-widest text-white/50 transition-all backdrop-blur-md"
      >
        {showPRD ? 'Hide PRD' : 'View Design PRD'}
      </button>

      {showPRD && (
        <div className="fixed inset-0 z-[200] bg-black overflow-y-auto p-8">
           <button onClick={() => setShowPRD(false)} className="absolute top-8 right-8 text-white/50 hover:text-white">Close</button>
           <DesignPRD />
        </div>
      )}
    </div>
  );
};

export default App;
