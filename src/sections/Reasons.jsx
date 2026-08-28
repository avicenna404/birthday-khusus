import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ReasonCard from '../components/ReasonCard';

export default function Reasons({ onNext, data }) {
  const [openCardId, setOpenCardId] = useState(null);

  const handleToggle = (id) => {
    setOpenCardId(openCardId === id ? null : id);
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
            Why You?
          </h2>
          <p className="font-serif text-sm md:text-base italic text-charcoal/60 font-semibold">
            "Aku sering mikir, sebenernya kenapa aku milih kamu?"
          </p>
        </div>

        {/* Reasons List */}
        <div className="flex flex-col gap-3 mt-4">
          {data.map((reason) => (
            <ReasonCard
              key={reason.id}
              reason={reason}
              isOpen={openCardId === reason.id}
              onToggle={() => handleToggle(reason.id)}
            />
          ))}
        </div>

        {/* Proceed Button */}
        <div className="mt-8 text-center">
          <button
            onClick={onNext}
            className="px-6 py-2.5 rounded-full bg-rose-dark text-cream font-serif text-xs md:text-sm font-semibold hover:bg-rose-dark/95 transition-all shadow-md active:scale-95 border border-rose-dark"
          >
            Dengar Lagu Kita →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
