
import React from 'react';

const FeatureArchitecture: React.FC = () => {
  return (
    <section>
      <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
        <div className="max-w-xl">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-4 h-[2px] bg-blue-500" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-black text-blue-500">Core Engine</span>
          </div>
          <h2 className="text-4xl font-bold tracking-tight leading-tight">
            Engineered for <br /> operational scale.
          </h2>
        </div>
        <p className="max-w-md text-white/50 text-sm font-medium leading-relaxed">
          Conductor isn't a campaign tool. It's the layer between your strategy and execution, 
          normalizing fragmented ESP environments into a single, reliable stream.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            title: "Global State Management",
            description: "Synchronize campaign state across Mailchimp, SendGrid, and Klaviyo in real-time.",
            icon: "M13 10V3L4 14h7v7l9-11h-7z"
          },
          {
            title: "Normalized Analytics",
            description: "Unified reporting that speaks one language, regardless of the provider's API quirks.",
            icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          },
          {
            title: "API-First Orchestration",
            description: "Extend your workflows with our robust SDK. Built for developers, managed by growth.",
            icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
          }
        ].map((item, i) => (
          <div key={i} className="group p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all relative overflow-hidden">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-6 border border-white/10 group-hover:border-blue-500/50 transition-colors">
              <svg className="w-5 h-5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
              </svg>
            </div>
            <h3 className="text-lg font-bold mb-4 tracking-tight">{item.title}</h3>
            <p className="text-sm text-white/40 leading-relaxed font-medium">{item.description}</p>
            
            <div className="absolute bottom-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <svg className="w-4 h-4 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureArchitecture;
