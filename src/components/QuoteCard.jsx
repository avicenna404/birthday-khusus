import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareHeart } from 'lucide-react';

export default function QuoteCard({ quote, index, isOpen, onToggle }) {
  const isLeft = index % 2 === 0;

  return (
    <div className={`flex flex-col w-full my-2 ${isLeft ? 'items-start' : 'items-end'}`}>
      {/* Chat Bubble Container */}
      <motion.div
        layout
        onClick={onToggle}
        className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl cursor-pointer shadow-sm relative group select-none ${
          isLeft 
            ? 'bg-rose-50 border border-rose-100 text-charcoal rounded-bl-none' 
            : 'bg-rose-dark text-cream rounded-br-none'
        }`}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        {/* Quote text */}
        <p className="font-serif italic text-xs md:text-sm md:leading-relaxed font-medium">
          "{quote.text}"
        </p>

        {/* Small tip indicators on hover */}
        <div className={`absolute top-2 ${isLeft ? '-right-6' : '-left-6'} opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-rose-light/50`}>
          <MessageSquareHeart size={14} />
        </div>
      </motion.div>

      {/* Expandable context box */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, scale: 0.95 }}
            animate={{ opacity: 1, height: 'auto', scale: 1 }}
            exit={{ opacity: 0, height: 0, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            className={`w-[80%] md:w-[65%] mt-2 overflow-hidden ${isLeft ? 'pl-4 self-start' : 'pr-4 self-end'}`}
          >
            <div className={`p-3 rounded-xl border text-[11px] md:text-xs leading-relaxed font-sans font-medium ${
              isLeft 
                ? 'bg-white border-rose-50 text-charcoal/70' 
                : 'bg-white border-rose-50 text-charcoal/70'
            }`}>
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
