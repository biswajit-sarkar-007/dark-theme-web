
import React from 'react';

const testimonials = [
  {
    author: "Elena Gilbert",
    role: "Creator of Visily",
    text: "Conductor sets a new standard in orchestration libraries. Integrating this into our growth stack was a game-changer for our workflow.",
    company: "Visily"
  },
  {
    author: "Niklaus Mikaelson",
    role: "Customer Operations",
    text: "The interface is so intuitive, it feels like it was made just for me. I've tried numerous tools, but none have been as effective.",
    company: "BetaList",
    stars: 5
  },
  {
    author: "Caroline Forbes",
    role: "CEO",
    text: "I stumbled upon this and I'm blown away. Reliability and calm under complexity is exactly what our team needed.",
    company: "WebProvise"
  },
  {
    author: "Damon Salvatore",
    role: "Founder",
    text: "Empowering creativity for innovators. The robust toolkit and intuitive controls make it a top choice for designers.",
    company: "Red Panda Network"
  },
  {
    author: "Stefan Salvatore",
    role: "Growth Engineer",
    text: "The unified analytics alone saved us 20 hours a week in reporting. Truly a world-class system.",
    company: "Mystic Falls Tech"
  },
  {
    author: "Bonnie Bennett",
    role: "Product Lead",
    text: "Clean interface, robust toolkit, and phenomenal performance. This is the future of email engineering.",
    company: "Grimoire Studios"
  }
];

const TestimonialsMasonry: React.FC = () => {
  return (
    <section className="max-w-screen-xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight mb-4">Trusted by the industry's finest.</h2>
        <p className="text-white/40 text-sm max-w-lg mx-auto leading-relaxed">
          Discover the power of comprehensive orchestration, packed with styles, components, and unified data.
        </p>
      </div>
      
      <div className="columns-1 md:columns-3 gap-6 space-y-6">
        {testimonials.map((t, i) => (
          <div key={i} className="break-inside-avoid p-6 rounded-2xl bg-white/[0.03] border border-white/10 relative group hover:bg-white/[0.05] transition-all">
            <div className="flex items-center justify-between mb-6">
               <div className="text-[11px] font-black uppercase tracking-[0.2em] text-white/40">{t.company}</div>
               <div className="w-5 h-5 bg-white/5 rounded-sm flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <svg className="w-3 h-3 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                  </svg>
               </div>
            </div>
            
            {t.stars && (
              <div className="flex gap-1 mb-4">
                {Array.from({length: t.stars}).map((_, star) => (
                  <svg key={star} className="w-3 h-3 text-white/40" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
            )}
            
            <p className="text-sm text-white/70 leading-relaxed font-medium mb-6">"{t.text}"</p>
            
            <div className="flex items-center space-x-3">
               <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-[10px] text-white/40">
                  {t.author.charAt(0)}
               </div>
               <div>
                  <div className="text-xs font-bold">{t.author}</div>
                  <div className="text-[10px] text-white/30 font-medium">{t.role}</div>
               </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsMasonry;
