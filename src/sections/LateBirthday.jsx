import React from 'react';
import { motion } from 'framer-motion';

export default function LateBirthday({ onNext, data }) {
  return (
    <div className="flex flex-col items-center justify-center p-4 max-w-xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col gap-6"
      >
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-rose-dark">
          {data.title}
        </h2>
        
        <p className="font-sans text-sm md:text-base leading-relaxed text-charcoal/80 font-medium">
          {data.text}
        </p>

        <div className="mt-4">
          <button
            onClick={onNext}
            className="px-6 py-2.5 rounded-full border border-rose-light text-rose-dark hover:bg-rose-50 font-serif text-xs md:text-sm font-semibold transition-all duration-300 shadow-sm"
          >
            {data.buttonText}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
