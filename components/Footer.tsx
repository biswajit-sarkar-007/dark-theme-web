
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 py-24 px-6 relative overflow-hidden">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="md:col-span-2">
           <div className="text-2xl font-bold tracking-tighter mb-6">CONDUCTOR</div>
           <p className="text-white/40 text-sm max-w-sm mb-8 leading-relaxed font-medium">
             The system that powers modern growth architecture. Precision-engineered email orchestration for teams that refuse to compromise.
           </p>
           
           <div className="p-8 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <div className="text-lg font-bold tracking-tight mb-1">Leave ops to us, focus on growth.</div>
                <div className="text-sm text-white/40 font-medium">Or email us at <span className="text-white">hello@conductor.io</span></div>
              </div>
              <button className="px-6 py-3 bg-white text-black text-xs font-black uppercase tracking-widest rounded-full flex items-center hover:bg-neutral-200 transition-colors">
                 FILL THE FORM
                 <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                 </svg>
              </button>
           </div>
        </div>

        <div>
           <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-6">Protocol</h4>
           <ul className="space-y-4 text-sm text-white/60 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Changelog</a></li>
           </ul>
        </div>

        <div>
           <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 mb-6">Company</h4>
           <ul className="space-y-4 text-sm text-white/60 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Legal</a></li>
           </ul>
        </div>
      </div>
      
      <div className="max-w-screen-xl mx-auto mt-24 flex flex-col md:flex-row items-center justify-between text-[10px] uppercase tracking-widest font-bold text-white/20 gap-4">
         <div>© 2025 CONDUCTOR LABS. ALL RIGHTS RESERVED.</div>
         <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">X.COM</a>
            <a href="#" className="hover:text-white transition-colors">DISCORD</a>
            <a href="#" className="hover:text-white transition-colors">GITHUB</a>
         </div>
      </div>

      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
    </footer>
  );
};

export default Footer;
