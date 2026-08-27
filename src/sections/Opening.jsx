import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Opening({ onOpen, data }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Stagger the textual appearance for emotional pacing
    const t1 = setTimeout(() => setStep(1), 1500); // "Very late, actually."
    const t2 = setTimeout(() => setStep(2), 3200); // "But I still..."
    const t3 = setTimeout(() => setStep(3), 4800); // Button

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-cream flex flex-col items-center justify-center px-6 relative z-10">
      <div className="max-w-md w-full text-center flex flex-col gap-6">
        
        {/* Line 1 */}
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="font-serif text-lg md:text-xl text-charcoal/80"
        >
          {data.lines[0]}
        </motion.p>

        {/* Line 2 */}
        {step >= 1 && (
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="font-serif text-lg md:text-xl text-rose-dark italic font-semibold"
          >
            {data.lines[1]}
          </motion.p>
        )}

        {/* Line 3 */}
        {step >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="font-serif text-xl md:text-2xl text-charcoal font-semibold leading-relaxed"
          >
            {data.lines[2]}
          </motion.p>
        )}

        {/* Action Button */}
        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="mt-8"
          >
            <button
              onClick={onOpen}
              className="px-8 py-3 rounded-full bg-rose-dark text-cream font-serif text-sm font-semibold hover:bg-rose-dark/95 hover:shadow-md transition-all duration-300 active:scale-95 border border-rose-dark"
            >
              {data.buttonText}
            </button>
          </motion.div>
        )}

      </div>
    </div>
  );
}
