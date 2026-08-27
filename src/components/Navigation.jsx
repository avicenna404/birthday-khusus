import React, { useState } from 'react';
import { Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation({ currentChapter, totalChapters, onChapterChange }) {
  const [isOpen, setIsOpen] = useState(false);

  // List of chapters mapped to human names
  const chaptersList = [
    { num: 1, name: "01 — A Little Place For You" },
    { num: 2, name: "02 — Why You?" },
    { num: 3, name: "03 — Our Songs" },
    { num: 4, name: "04 — The Words I Remember" },
    { num: 5, name: "05 — Our Plans" },
    { num: 6, name: "06 — The Years Ahead" },
    { num: 7, name: "07 — What's In My Mind" },
  ];

  const handleSelect = (num) => {
    onChapterChange(num);
    setIsOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-cream/70 backdrop-blur-md border-b border-rose-100/30 px-6 py-4 flex items-center justify-between select-none">
        {/* Left Side Logo */}
        <div className="flex items-center gap-1.5">
          <span className="font-serif text-sm md:text-base font-bold text-rose-dark tracking-wide">
            A Little Place I Made For You
          </span>
          <span className="text-xs text-charcoal/40 font-medium">| Nana's Corner</span>
        </div>

        {/* Center/Right Controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            {/* Prev Button */}
            <button
              onClick={() => onChapterChange(Math.max(1, currentChapter - 1))}
              disabled={currentChapter === 1}
              className={`p-1 rounded-full transition-all ${
                currentChapter === 1 
                  ? 'text-charcoal/20 cursor-not-allowed' 
                  : 'text-charcoal/60 hover:text-rose-dark hover:bg-rose-50'
              }`}
            >
              <ChevronLeft size={18} />
            </button>

            {/* Chapter Indicator */}
            <span className="font-serif text-xs md:text-sm font-semibold text-charcoal/80 w-24 text-center">
              Chapter {currentChapter.toString().padStart(2, '0')} / {totalChapters.toString().padStart(2, '0')}
            </span>

            {/* Next Button */}
            <button
              onClick={() => onChapterChange(Math.min(totalChapters, currentChapter + 1))}
              disabled={currentChapter === totalChapters}
              className={`p-1 rounded-full transition-all ${
                currentChapter === totalChapters 
                  ? 'text-charcoal/20 cursor-not-allowed' 
                  : 'text-charcoal/60 hover:text-rose-dark hover:bg-rose-50'
              }`}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Menu Trigger */}
          <button
            onClick={() => setIsOpen(true)}
            className="p-1.5 text-charcoal/60 hover:text-rose-dark hover:bg-rose-50 rounded-full transition-all"
          >
            <Menu size={18} />
          </button>
        </div>
      </header>

      {/* Slide-out Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-charcoal/20 backdrop-blur-sm z-50 pointer-events-auto"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-cream shadow-2xl z-50 p-6 flex flex-col justify-between border-l border-rose-100"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-6 border-b border-rose-100">
                  <h3 className="font-serif text-lg font-bold text-rose-dark">Index Buku</h3>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-1 text-charcoal/60 hover:text-rose-dark rounded-full transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Chapter Links */}
                <nav className="mt-8 flex flex-col gap-2">
                  {chaptersList.map((chap) => {
                    const isActive = currentChapter === chap.num;
                    return (
                      <button
                        key={chap.num}
                        onClick={() => handleSelect(chap.num)}
                        className={`w-full text-left p-3.5 rounded-xl font-serif text-sm font-semibold transition-all flex items-center justify-between ${
                          isActive
                            ? 'bg-rose-dark text-cream shadow-sm'
                            : 'text-charcoal hover:bg-rose-50/50 hover:text-rose-dark'
                        }`}
                      >
                        <span>{chap.name}</span>
                        {isActive && <span className="text-[10px] bg-cream text-rose-dark font-sans px-2 py-0.5 rounded-full font-bold">Active</span>}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Footer */}
              <div className="text-[10px] text-charcoal/40 font-medium text-center border-t border-rose-100/50 pt-4">
                Made for Nana • 2026 First Chapter
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
