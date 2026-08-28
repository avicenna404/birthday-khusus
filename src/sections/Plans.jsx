import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Code, Heart } from 'lucide-react';

export default function Plans({ onNext, data }) {
  // Map string icon names to Lucide components
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'calendar': return <Calendar className="w-5 h-5 text-rose-dark" />;
      case 'code': return <Code className="w-5 h-5 text-rose-dark" />;
      case 'heart': return <Heart className="w-5 h-5 text-rose-dark" />;
      default: return <Heart className="w-5 h-5 text-rose-dark" />;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 max-w-xl mx-auto w-full min-h-[75vh]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full flex flex-col gap-6"
      >
        {/* Section Header */}
        <div className="text-center">
          <h2 className="font-serif text-3xl font-bold text-rose-dark mb-1">
            Our Plans
          </h2>
          <p className="font-serif text-sm md:text-base italic text-charcoal/60 font-semibold">
            "Beberapa rencana sederhana yang pengen aku wujudin bareng kamu."
          </p>
        </div>

        {/* Plans Container */}
        <div className="flex flex-col gap-4 mt-2">
          {data.map((plan) => (
            <div 
              key={plan.id}
              className="flex items-start gap-4 p-4 bg-white border border-rose-100 rounded-2xl shadow-sm hover:shadow-md hover:bg-rose-50/10 transition-all duration-300"
            >
              {/* Icon Container */}
              <div className="p-3 bg-rose-50 rounded-xl border border-rose-100 flex-shrink-0">
                {getIcon(plan.icon)}
              </div>

              {/* Story Details */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1.5">
                  <h3 className="font-serif text-base font-bold text-charcoal">{plan.title}</h3>
                  <span className="text-[10px] bg-rose-50 border border-rose-100/50 text-rose-dark px-2 py-0.5 rounded-full font-bold font-mono">
                    {plan.target}
                  </span>
                </div>
                <p className="text-xs md:text-sm text-charcoal/70 leading-relaxed font-sans font-medium">
                  {plan.story}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Proceed Button */}
        <div className="mt-4 text-center">
          <button
            onClick={onNext}
            className="px-6 py-2.5 rounded-full bg-rose-dark text-cream font-serif text-xs md:text-sm font-semibold hover:bg-rose-dark/95 transition-all shadow-md active:scale-95 border border-rose-dark"
          >
            Melihat Masa Depan →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
