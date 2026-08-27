import React from 'react';
import { motion } from 'framer-motion';

export default function Future({ onNext, data }) {
  // Container animation variants for stagger
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 60 } }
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
          <h2 className="font-serif text-3xl font-bold text-rose-dark mb-2">
            The Years Ahead
          </h2>
          <p className="text-xs md:text-sm text-charcoal/60 font-semibold max-w-sm mx-auto leading-relaxed">
            "These aren't promises about the future. They're just things I hope we'll get to experience."
          </p>
        </div>

        {/* Vertical Timeline */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="relative border-l-2 border-dashed border-rose-light/30 pl-6 ml-2 flex flex-col gap-5 mt-4"
        >
          {data.map((node, index) => {
            const isLast = index === data.length - 1;
            return (
              <motion.div 
                key={node.period}
                variants={itemVariants}
                className="relative"
              >
                {/* Bullet node indicator */}
                <span className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-rose-light bg-cream flex items-center justify-center ${isLast ? 'scale-125 bg-rose-dark border-rose-dark' : ''}`}>
                  {isLast && <span className="w-1.5 h-1.5 bg-cream rounded-full animate-ping" />}
                </span>

                {/* Content card */}
                <div className={`p-3.5 rounded-xl border ${isLast ? 'bg-rose-50/20 border-rose-light/50 shadow-sm' : 'bg-white border-rose-100'}`}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[10px] bg-rose-50 text-rose-dark px-2.5 py-0.5 rounded-full font-bold border border-rose-100/30">
                      {node.period}
                    </span>
                    <span className="font-serif text-xs font-bold text-charcoal/40">{node.title}</span>
                  </div>
                  
                  <p className={`text-xs md:text-sm font-sans font-medium ${isLast ? 'text-rose-dark font-serif italic text-base leading-relaxed' : 'text-charcoal/70'}`}>
                    {node.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Ending Caption */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="text-center font-serif text-sm text-rose-dark italic font-bold mt-4"
        >
          "Ternyata kita udah sejauh ini."
        </motion.p>

        {/* Proceed Button */}
        <div className="mt-4 text-center">
          <button
            onClick={onNext}
            className="px-6 py-2.5 rounded-full bg-rose-dark text-cream font-serif text-xs md:text-sm font-semibold hover:bg-rose-dark/95 transition-all shadow-md active:scale-95 border border-rose-dark"
          >
            Yang Ingin Aku Sampaikan... →
          </button>
        </div>
      </motion.div>
    </div>
  );
}
