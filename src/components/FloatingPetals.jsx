import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Petal = ({ delay, duration, startX, scale, rotate }) => {
  return (
    <motion.svg
      className="absolute top-0 pointer-events-none select-none text-rose-100 fill-current opacity-70 z-0"
      style={{
        left: `${startX}%`,
        transform: `scale(${scale})`,
      }}
      width="24"
      height="24"
      viewBox="0 0 20 20"
      initial={{ y: -30, rotate: rotate, opacity: 0 }}
      animate={{
        y: ['-5vh', '105vh'],
        x: ['0px', `${Math.random() * 100 - 50}px`, `${Math.random() * 100 - 50}px`, '0px'],
        rotate: [rotate, rotate + 360 * (Math.random() > 0.5 ? 1 : -1)],
        opacity: [0, 0.8, 0.8, 0]
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "linear"
      }}
    >
      {/* Soft organic rose/sakura petal shape */}
      <path d="M10,0 C14,4 18,8 15,13 C12,18 6,18 3,13 C0,8 6,4 10,0 Z" />
    </motion.svg>
  );
};

export default function FloatingPetals() {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    // Generate constant count of 15 petals to preserve performance
    const newPetals = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      delay: Math.random() * 15,
      duration: 12 + Math.random() * 15,
      startX: Math.random() * 100,
      scale: 0.4 + Math.random() * 0.8,
      rotate: Math.random() * 360,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((p) => (
        <Petal key={p.id} {...p} />
      ))}
    </div>
  );
}
