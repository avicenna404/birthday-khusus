import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronDown } from 'lucide-react';

export default function ReasonCard({ reason, isOpen, onToggle }) {
  const isEnding = reason.isEnding;

  return (
    <motion.div 
      layout
      className={`border rounded-2xl p-4 transition-all duration-300 shadow-sm ${
        isOpen 
          ? 'bg-rose-50/50 border-rose-light/50 ring-1 ring-rose-light/20' 
          : 'bg-white hover:bg-rose-50/20 border-rose-100'
      } cursor-pointer`}
      onClick={onToggle}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-4">
          {/* Card Number */}
          <span className="font-serif text-2xl font-bold text-rose-light tracking-wide select-none">
            {reason.id}
          </span>
          
          <div className="pt-0.5">
            {/* Title */}
            <h3 className={`font-serif text-base font-semibold leading-snug ${isEnding ? 'text-rose-dark' : 'text-charcoal'}`}>
              {reason.title}
            </h3>
          </div>
        </div>

        {/* Indicator */}
        <motion.div 
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="text-rose-light/70 p-1 rounded-full hover:bg-rose-50 flex-shrink-0"
        >
          <ChevronDown size={16} />
        </motion.div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <div className="pl-9 pr-2 pt-3 pb-1 border-t border-rose-100/50 mt-3">
              <p className="text-xs md:text-sm text-charcoal/80 leading-relaxed font-sans font-medium">
                {reason.desc}
              </p>
              
              {isEnding && (
                <div className="flex items-center gap-1.5 mt-4 text-[10px] md:text-xs text-rose-dark font-semibold">
                  <Heart size={12} className="fill-current animate-pulse" />
                  <span>Aku memilih kamu.</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
