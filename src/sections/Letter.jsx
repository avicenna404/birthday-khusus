import React from 'react';
import { motion } from 'framer-motion';

export default function Letter({ onNext, data }) {
  return (
    <div className="flex flex-col items-center justify-center p-4 max-w-xl mx-auto w-full min-h-[75vh]">
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="w-full flex flex-col gap-6"
      >
        {/* Section Title */}
        <div className="text-center">
          <h2 className="font-serif text-sm uppercase tracking-widest text-charcoal/40 font-bold mb-1">
            If I Could Tell You Everything
          </h2>
        </div>

        {/* Paper-styled letter container */}
        <div className="bg-[#FCFBF7] border border-rose-100/50 rounded-3xl p-6 md:p-8 shadow-sm relative overflow-hidden">
          {/* Notebook line effect on the left border */}
          <div className="absolute left-4 top-0 bottom-0 w-0.5 border-l border-red-200/50" />
          
          <div className="pl-4">
            {/* Greeting */}
            <h3 className="font-serif text-lg font-bold text-rose-dark mb-4">
              {data.greeting}
            </h3>

            {/* Letter Content paragraphs */}
            <div className="flex flex-col gap-4 font-sans text-xs md:text-sm text-charcoal/80 leading-relaxed font-medium">
              {data.paragraphs.map((p, i) => {
                // Highlight critical text as per user requested quotes
                if (p.includes("Lu gak harus selalu jadi versi terbaik")) {
                  return (
                    <p key={i}>
                      <span className="font-serif italic font-semibold text-rose-dark/95 border-b border-rose-light/10 bg-rose-50/20 px-1 py-0.5 rounded">
                        {p}
                      </span>
                    </p>
                  );
                }
                return <p key={i}>{p}</p>;
              })}
            </div>

            {/* Sign-off */}
            <div className="mt-8 text-right pr-4">
              <p className="font-serif text-xs md:text-sm text-charcoal/50 italic">{data.signature}</p>
              <p className="font-serif text-base font-bold text-rose-dark tracking-wide mt-1.5">Me</p>
            </div>
          </div>
        </div>

        {/* Proceed Button */}
        <div className="text-center mt-2">
          <button
            onClick={onNext}
            className="px-6 py-2.5 rounded-full bg-rose-dark text-cream font-serif text-xs md:text-sm font-semibold hover:bg-rose-dark/95 transition-all shadow-md active:scale-95 border border-rose-dark"
          >
            Satu Hal Terakhir... 🌷
          </button>
        </div>
      </motion.div>
    </div>
  );
}
