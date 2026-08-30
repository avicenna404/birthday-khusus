import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareHeart } from 'lucide-react';

export default function QuoteCard({ quote, index, isOpen, onToggle }) {
  // Variasi warna selang-seling biar tetep estetik, tapi posisi FIX rata kiri
  const isDarkCard = index % 2 !== 0; 

  return (
    <div className="flex flex-col w-full my-2 items-start text-left">
      {/* Chat Bubble Container (Kunci rata kiri) */}
      <motion.div
        layout
        onClick={onToggle}
        className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl cursor-pointer shadow-sm relative group select-none rounded-bl-none ${
          isDarkCard 
            ? 'bg-rose-dark text-cream' 
            : 'bg-rose-50 border border-rose-100 text-charcoal'
        }`}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        {/* Quote text */}
        <p className="font-serif italic text-xs md:text-sm md:leading-relaxed font-medium">
          "{quote.text}"
        </p>

        {/* Small tip indicators on hover (Selalu di kanan bubble) */}
        <div className="absolute top-2 -right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-rose-light/50">
          <MessageSquareHeart size={14} />
        </div>
      </motion.div>

      {/* Expandable context box (Kunci rata kiri) */}
      <AnimatePresence initial={false}>
        {isOpen && quote.context && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.95 }}
            animate={{ opacity: 1, height: 'auto', scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            className="w-[85%] md:w-[70%] mt-2 overflow-hidden self-start"
          >
            <div className="p-3 rounded-xl border border-rose-100 bg-white text-charcoal/70 text-[11px] md:text-xs leading-relaxed font-sans font-medium shadow-sm">
              <div className="flex items-center gap-1 text-rose-dark font-semibold mb-1 text-[10px]">
                <span>Memori dibalik ini</span>
              </div>
              <p>{quote.context}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}