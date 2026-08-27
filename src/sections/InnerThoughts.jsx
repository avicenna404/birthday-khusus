import React from 'react';
import { motion } from 'framer-motion';

export default function InnerThoughts({ onNext, data }) {
  return (
    <div className="flex flex-col items-center justify-center p-6 max-w-lg mx-auto text-center min-h-[70vh]">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col gap-6"
      >
        {/* Title */}
        <h2 className="font-serif text-sm uppercase tracking-widest text-charcoal/40 font-bold">
          What I Don't Always Know How To Say
        </h2>

        {/* Highlighted core quote */}
        <div className="my-4">
          <motion.p
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="font-serif text-2xl md:text-3xl font-extrabold text-rose-dark italic border-b-2 border-rose-light/20 pb-4 inline-block px-4"
          >
            "{data.highlight}"
          </motion.p>
        </div>

        {/* Narrative description */}
        <p className="font-sans text-xs md:text-sm md:leading-relaxed text-charcoal/80 font-medium max-w-md mx-auto whitespace-pre-line">
          {data.explanation}
        </p>

        {/* Button to proceed to letter */}
        <div className="mt-8">
          <button
            onClick={onNext}
            className="px-6 py-2.5 rounded-full border border-rose-light text-rose-dark hover:bg-rose-50 font-serif text-xs md:text-sm font-semibold transition-all duration-300 shadow-sm"
          >
            Buka Surat Untukmu →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
