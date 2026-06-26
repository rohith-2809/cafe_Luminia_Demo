import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ onComplete }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(onComplete, 1200); // Wait for exit animation to finish
    }, 2800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-[var(--color-navy)] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Subtle background glow */}
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C5A880] rounded-full blur-[150px]"
          />

          <div className="relative z-10 flex flex-col items-center justify-center h-full pt-10">
            {/* Elegant Logo Reveal */}
            <motion.div className="overflow-hidden mb-16">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                className="text-white text-5xl sm:text-6xl md:text-9xl font-[family-name:var(--font-gyahegi)] tracking-widest drop-shadow-2xl px-4 text-center"
              >
                LUMNIA
              </motion.h1>
            </motion.div>

            {/* Subtitle & Loading Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="flex flex-col items-center gap-6"
            >
              <p className="text-[#C5A880] font-serif italic tracking-[0.3em] text-sm md:text-base uppercase">
                Premium Bakery & Cafe
              </p>
              
              {/* Minimalist Progress Dot */}
              <div className="flex gap-2">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
                    transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-1.5 h-1.5 rounded-full bg-[#C5A880]"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
