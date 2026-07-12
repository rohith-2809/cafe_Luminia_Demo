import React from 'react';
import { motion } from 'framer-motion';



export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[var(--color-navy)]">
      {/* Background Image with Overlay and Subtle Zoom */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: `url('/hero.png')` }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0B1B3D]/30 via-transparent to-[#0B1B3D]/90" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[#C5A880] uppercase tracking-[0.3em] text-sm md:text-base font-semibold mb-8 md:mb-4 mt-8"
        >
          Welcome to
        </motion.p>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: [0, -10, 0] }}
          transition={{ 
            opacity: { duration: 0.8, delay: 0.2, ease: "easeOut" },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }
          }}
          className="text-white text-5xl sm:text-6xl md:text-8xl lg:text-9xl mb-12 md:mb-20 font-[family-name:var(--font-gyahegi)] tracking-wide drop-shadow-lg"
        >
          LUMNIA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-white/90 text-lg md:text-2xl font-light mb-8 tracking-wide font-serif italic"
        >
          Premium Bakery & Cafe
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="text-white/80 text-base md:text-lg max-w-2xl mx-auto mb-14"
        >
          From exquisite cakes to authentic Chinese high quality taste. Every dish is a masterpiece, crafted with premium ingredients and passion.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        >
          <a
            href="#menu"
            className="inline-block bg-[#C5A880] text-[var(--color-navy)] px-10 py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-white hover:-translate-y-1 transform transition-all duration-300 shadow-xl hover:shadow-2xl"
          >
            Explore Menu
          </a>
        </motion.div>
      </div>

    </section>
  );
}
