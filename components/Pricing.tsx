
import React from 'react';

const Pricing: React.FC = () => {
  const plans = [
    {
      name: "Starter",
      price: "$1,199",
      interval: "month",
      description: "Ideal for growing teams looking to unify their infrastructure.",
      features: [
        "One node per orbit",
        "Unlimited deployment requests",
        "8-48 hours super-fast delivery",
        "Dedicated account orchestrator",
        "Cancel or pause anytime"
      ],
      cta: "Book a call"
    },
    {
      name: "Pro",
      price: "$2,499",
      interval: "month",
      description: "Full orchestration for agencies and global enterprises.",
      features: [
        "Unlimited nodes per orbit",
        "Priority infrastructure access",
        "Real-time custom integrations",
        "Private API gateway",
        "Global edge synchronization"
      ],
      cta: "Book a call",
      isPopular: true
    }
  ];

  return (
    <section>
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold tracking-tight mb-4">Find the perfect plan for you</h2>
        <p className="text-white/40 text-sm font-medium">Peace of mind, you can cancel anytime, for any reason.</p>
      </div>
      
      <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 max-w-4xl mx-auto">
        {plans.map((plan, i) => (
          <div key={i} className={`flex-1 p-8 rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.05] to-transparent relative group transition-all duration-500 hover:border-white/20 ${plan.isPopular ? 'ring-1 ring-white/10' : ''}`}>
             <div className="mb-8">
                <h3 className="text-lg font-bold mb-4">{plan.name}</h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-4xl font-black tracking-tight">{plan.price}</span>
                  <span className="text-white/30 text-xs font-medium ml-2">/ {plan.interval}</span>
                </div>
                <p className="text-xs text-white/40 leading-relaxed font-medium h-8">{plan.description}</p>
             </div>
             
             <button className={`w-full py-3 px-4 rounded-full text-xs font-black uppercase tracking-widest transition-all mb-8 ${plan.isPopular ? 'bg-white text-black hover:bg-neutral-200' : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'}`}>
                {plan.cta}
             </button>
             
             <div className="space-y-4">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-center text-xs text-white/50 font-medium">
                     <svg className="w-3 h-3 mr-3 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                     </svg>
                     {feature}
                  </div>
                ))}
             </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
