import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Candle from '../components/Candle';

export default function BirthdayCandle({ onNext, data }) {
  const [extinguished, setExtinguished] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <Candle 
        candleData={data} 
        onExtinguish={() => {
          // Delay showing the proceed button to let the candle extinction feel complete
          setTimeout(() => {
            setExtinguished(true);
          }, 1000);
        }} 
      />

      {extinguished && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, type: "spring" }}
          className="mt-4 flex flex-col items-center gap-4 text-center"
        >
          {/* Tiny emerging flower bud */}
          <div className="w-10 h-10 flex items-center justify-center text-rose-dark bg-rose-50 rounded-full border border-rose-100/50 shadow-inner animate-bounce">
            🌱
          </div>

          <button
            onClick={onNext}
            className="px-6 py-2.5 rounded-full bg-rose-dark text-cream font-serif text-xs md:text-sm font-semibold hover:bg-rose-dark/95 transition-all shadow-md active:scale-95 border border-rose-dark"
          >
            {data.buttonText}
          </button>
        </motion.div>
      )}
    </div>
  );
}
