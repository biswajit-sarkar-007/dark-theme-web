
import React from 'react';
import { DIAMOND_PATTERN } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-24 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="inline-flex items-center px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-8">
          <span className="text-[10px] text-white/40 tracking-[0.2em] uppercase font-bold">Protocol v3.14 — Early Access Available</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.05]">
          Orchestrate across any <br />
          <span className="text-white/40">infrastructure.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
          The unified control plane for multi-platform email deployment. 
          Manage 15+ providers from a single, engineered interface.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-black text-sm font-bold rounded-full uppercase tracking-[0.2em] flex items-center justify-center hover:bg-neutral-200 transition-all group">
            Start Project
            <svg className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
          <button className="w-full sm:w-auto px-8 py-4 bg-white/5 border border-white/10 text-white text-sm font-bold rounded-full uppercase tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center">
            Documentation
            <svg className="ml-2 w-4 h-4 transform group-hover:rotate-45 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-32 max-w-5xl mx-auto">
        <div className="relative rounded-2xl border border-white/5 bg-gradient-to-b from-white/10 to-transparent p-1 overflow-hidden">
          <div className="bg-black rounded-xl overflow-hidden aspect-video relative flex items-center justify-center">
             {/* Mock visual of orchestration */}
             <div className="absolute inset-0 opacity-40">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 blur-[120px] rounded-full" />
             </div>
             
             <div className="relative z-10 grid grid-cols-5 gap-8 items-center p-12 w-full">
                <div className="col-span-2 space-y-4">
                  <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                       <div className="w-2 h-2 rounded-full bg-blue-500" />
                       <div className="text-[10px] font-bold tracking-widest text-white/40">CAMPAIGN SOURCE</div>
                    </div>
                    <div className="h-4 w-full bg-white/10 rounded mb-2" />
                    <div className="h-4 w-3/4 bg-white/10 rounded" />
                  </div>
                </div>
                
                <div className="flex justify-center">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center animate-pulse">
                    <div className="w-6 h-6 border-t-2 border-blue-500 rounded-full animate-spin" />
                  </div>
                </div>

                <div className="col-span-2 grid grid-cols-2 gap-2">
                   {Array.from({length: 6}).map((_, i) => (
                     <div key={i} className="p-2 border border-white/5 bg-white/[0.02] rounded-md flex items-center justify-center">
                        <div className="w-3 h-3 bg-white/10 rounded-sm" />
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>

      {DIAMOND_PATTERN}
    </section>
  );
};

export default Hero;
