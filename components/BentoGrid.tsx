
import React from 'react';

const BentoGrid: React.FC = () => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
      {/* Large visual block */}
      <div className="md:col-span-4 md:row-span-2 p-8 bg-white/[0.02] border border-white/5 rounded-3xl relative overflow-hidden group">
         <div className="relative z-10 flex flex-col h-full">
            <div className="mb-auto">
              <div className="inline-flex items-center px-2 py-1 bg-blue-500/10 border border-blue-500/20 rounded-md mb-4">
                <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Protocol Overview</span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight mb-4">Set the product direction.</h3>
              <p className="text-white/40 max-w-sm text-sm font-medium">Align your team around a unified campaign timeline. Plan, manage, and track initiatives with visual planning tools.</p>
            </div>
            
            <div className="mt-12 relative flex-1 flex items-center justify-center">
               <div className="w-full h-full bg-black/40 rounded-xl border border-white/5 p-6 font-mono text-[10px] text-white/30 overflow-hidden select-none">
                  <div className="flex justify-between border-b border-white/5 pb-2 mb-4">
                    <span>AUG 3</span>
                    <span>AUG 10</span>
                    <span className="text-blue-500">AUG 22</span>
                    <span>SEP 8</span>
                  </div>
                  <div className="space-y-4">
                    <div className="h-8 bg-white/5 rounded-md w-3/4 flex items-center px-4 relative">
                       <span className="z-10">Realtime inference</span>
                       <div className="absolute right-4 w-3 h-3 bg-blue-500 rotate-45" />
                    </div>
                    <div className="h-8 bg-white/5 rounded-md w-1/2 flex items-center px-4">
                       <span>Beta Testing</span>
                    </div>
                    <div className="h-8 bg-white/5 rounded-md w-full flex items-center px-4 opacity-50">
                       <span>RLHF Fine Tuning</span>
                    </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Side small blocks */}
      <div className="md:col-span-2 md:row-span-1 p-8 bg-white/[0.02] border border-white/5 rounded-3xl group flex flex-col justify-between hover:border-white/20 transition-all">
         <div>
            <h4 className="font-bold tracking-tight mb-2">Project Updates</h4>
            <p className="text-xs text-white/40 font-medium leading-relaxed">Communicate progress and health with built-in telemetry.</p>
         </div>
         <div className="mt-4 p-3 bg-black border border-white/10 rounded-xl">
            <div className="flex items-center justify-between">
               <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">On track</span>
               <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="mt-2 text-[10px] text-white/60">Ready for launch next Tuesday.</div>
         </div>
      </div>

      <div className="md:col-span-2 md:row-span-1 p-8 bg-white/[0.02] border border-white/5 rounded-3xl group flex flex-col justify-between hover:border-white/20 transition-all">
         <div>
            <h4 className="font-bold tracking-tight mb-2">Self-driving Ops</h4>
            <p className="text-xs text-white/40 font-medium leading-relaxed">AI assistance for routine, manual infrastructure tasks.</p>
         </div>
         <div className="mt-4 flex -space-x-2">
            {[1,2,3,4].map(i => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-neutral-800" />
            ))}
         </div>
      </div>
    </section>
  );
};

export default BentoGrid;
