import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Flower from '../components/Flower';
import { RotateCcw } from 'lucide-react';

export default function Ending({ onReset, data }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Stagger final messages and flower bloom triggers
    const t1 = setTimeout(() => setStep(1), 1500); // "Happy birthday..."
    const t2 = setTimeout(() => setStep(2), 3500); // "This is only..."
    const t3 = setTimeout(() => setStep(3), 5500); // Trigger flower bloom & prompt
    const t4 = setTimeout(() => setStep(4), 8500); // Trigger final credit & reset button

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center p-6 max-w-lg mx-auto text-center min-h-[85vh] relative z-10 pb-20">
      
      {/* Intro Name */}
      <motion.h3 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="font-serif text-2xl font-bold text-rose-dark mb-4"
      >
        Nana,
      </motion.h3>

      {/* Main birthday wish */}
      {step >= 1 && (
        <motion.p 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="font-serif text-lg md:text-xl text-charcoal leading-relaxed font-semibold"
        >
          {data.message}
        </motion.p>
      )}

      {/* Sub message */}
      {step >= 2 && (
        <motion.p 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5 }}
          className="font-serif text-base text-rose-light italic font-bold mt-2"
        >
          "{data.subMessage}"
        </motion.p>
      )}

      {/* Interactive Blooming Flower segment */}
      {step >= 3 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="mt-6 flex flex-col items-center"
        >
          <Flower />
          
          <p className="text-[10px] text-charcoal/40 font-semibold italic mt-2 max-w-[250px]">
            {data.bloomPrompt}
          </p>
        </motion.div>
      )}

      {/* Final credits & Reset button */}
      {step >= 4 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="mt-8 flex flex-col items-center gap-6"
        >
          <div className="p-3 bg-rose-50/30 border border-rose-100/50 rounded-2xl">
            <p className="font-serif text-xs md:text-sm text-rose-dark italic font-semibold">
              Made with more thought than I probably know how to explain. 🌷
            </p>
          </div>

          <button
            onClick={onReset}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-charcoal/20 text-charcoal/60 hover:text-rose-dark hover:border-rose-light hover:bg-rose-50 text-xs font-semibold transition-all duration-300 shadow-sm active:scale-95 bg-white"
          >
            <RotateCcw size={13} /> {data.bloomLabel}
          </button>
        </motion.div>
      )}

    </div>
  );
}
