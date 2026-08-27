import React, { useState } from 'react';
import { motion } from 'framer-motion';
import QuoteCard from '../components/QuoteCard';

export default function Quotes({ onNext, data }) {
  const [openQuoteIdx, setOpenQuoteIdx] = useState(null);

  const handleToggle = (idx) => {
    setOpenQuoteIdx(openQuoteIdx === idx ? null : idx);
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
            The Words I Remember
          </h2>
          <p className="font-serif text-sm md:text-base italic text-charcoal/60 font-semibold">
            "Beberapa obrolan tersimpan rapi di kepala, gw tulis di sini biar kita gak lupa."
          </p>
        </div>

        {/* Chat Log Bubble Area */}
        <div className="flex flex-col gap-1 bg-cream/40 p-4 border border-rose-100/20 rounded-3xl shadow-inner max-h-[48vh] overflow-y-auto">
          {data.map((quote, idx) => (
            <QuoteCard
              key={idx}
              quote={quote}
              index={idx}
              isOpen={openQuoteIdx === idx}
              onToggle={() => handleToggle(idx)}
            />
          ))}
        </div>

        {/* Proceed Button */}
        <div className="mt-4 text-center">
          <button
            onClick={onNext}
            className="px-6 py-2.5 rounded-full bg-rose-dark text-cream font-serif text-xs md:text-sm font-semibold hover:bg-rose-dark/95 transition-all shadow-md active:scale-95 border border-rose-dark"
          >
            Lihat Rencana Kita →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
