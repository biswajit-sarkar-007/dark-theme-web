
import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-black/50 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between h-16 px-6">
        <div className="flex items-center space-x-8">
          <a href="/" className="text-xl font-bold tracking-tight">CONDUCTOR</a>
          <div className="hidden md:flex items-center space-x-6">
            <a href="#features" className="text-xs uppercase tracking-[0.2em] font-medium text-white/60 hover:text-white transition-colors">Architecture</a>
            <a href="#testimonials" className="text-xs uppercase tracking-[0.2em] font-medium text-white/60 hover:text-white transition-colors">Social Proof</a>
            <a href="#pricing" className="text-xs uppercase tracking-[0.2em] font-medium text-white/60 hover:text-white transition-colors">Infrastructure</a>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center px-3 py-1 bg-white/5 border border-white/10 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse" />
            <span className="text-[10px] text-emerald-500 font-semibold tracking-wider uppercase">System Stable</span>
          </div>
          <button className="px-5 py-2 bg-white text-black text-xs font-bold rounded-full uppercase tracking-widest hover:bg-neutral-200 transition-colors">
            Start Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
