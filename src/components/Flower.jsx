import React from 'react';
import { motion } from 'framer-motion';

export default function Flower() {
  return (
    <div className="relative w-48 h-64 mx-auto flex items-center justify-center select-none pointer-events-none">
      <svg viewBox="0 0 100 150" className="w-full h-full filter drop-shadow-sm">
        {/* Stem Drawing Animation */}
        <motion.path
          d="M50,150 Q47,105 50,65"
          fill="none"
          stroke="#7CA982"
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        />
        
        {/* Left Leaf */}
        <motion.path
          d="M49,115 C32,110 28,98 30,92 C33,98 42,106 49,109"
          fill="#7CA982"
          style={{ originX: 0.9, originY: 0.9 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.0, duration: 1, ease: "easeOut" }}
        />

        {/* Right Leaf */}
        <motion.path
          d="M51,100 C68,95 72,83 70,77 C67,83 58,91 51,94"
          fill="#7CA982"
          style={{ originX: 0.1, originY: 0.9 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.3, duration: 1, ease: "easeOut" }}
        />

        {/* Sepal (Base support of flower) */}
        <motion.path
          d="M44,65 C46,70 54,70 56,65 C53,67 47,67 44,65 Z"
          fill="#5B8266"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.6, duration: 0.5 }}
        />

        {/* Tulip Petals (Blooming Animation) */}
        
        {/* Back-Center Petal (Deep rose) */}
        <motion.path
          d="M50,65 C40,43 38,18 50,12 C62,18 60,43 50,65 Z"
          fill="#A44A5E"
          style={{ originX: '50px', originY: '65px' }}
          initial={{ scaleY: 0.1, scaleX: 0.1, opacity: 0 }}
          animate={{ scaleY: 1, scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.8, duration: 2.2, type: "spring", stiffness: 35, damping: 12 }}
        />

        {/* Left Outer Petal (Dusty rose) */}
        <motion.path
          d="M50,65 C34,54 28,28 44,22 C47,30 49,46 50,65 Z"
          fill="#C97C89"
          style={{ originX: '50px', originY: '65px' }}
          initial={{ rotate: -5, scale: 0.1, opacity: 0 }}
          animate={{ rotate: -28, scale: 1, opacity: 1 }}
          transition={{ delay: 2.0, duration: 2.0, type: "spring", stiffness: 45, damping: 10 }}
        />

        {/* Right Outer Petal (Dusty rose) */}
        <motion.path
          d="M50,65 C66,54 72,28 56,22 C53,30 51,46 50,65 Z"
          fill="#C97C89"
          style={{ originX: '50px', originY: '65px' }}
          initial={{ rotate: 5, scale: 0.1, opacity: 0 }}
          animate={{ rotate: 28, scale: 1, opacity: 1 }}
          transition={{ delay: 2.0, duration: 2.0, type: "spring", stiffness: 45, damping: 10 }}
        />

        {/* Center-Front Petal (Blush light pink) */}
        <motion.path
          d="M50,65 C41,52 44,32 50,26 C56,32 59,52 50,65 Z"
          fill="#FFCCD5"
          style={{ originX: '50px', originY: '65px' }}
          initial={{ scaleY: 0.1, scaleX: 0.1, opacity: 0 }}
          animate={{ scaleY: 0.98, scaleX: 0.98, opacity: 1 }}
          transition={{ delay: 2.3, duration: 1.8, type: "spring", stiffness: 50, damping: 15 }}
        />
      </svg>
    </div>
  );
}
