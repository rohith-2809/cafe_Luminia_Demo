import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Info from '../components/Info';

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-40 pb-24 bg-[var(--color-beige)] min-h-screen overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 text-center mb-16 md:mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif mb-8 text-[var(--color-navy)] leading-tight"
        >
          The Story of <br/><span className="italic text-[#C5A880]">LUMNIA</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="h-1 bg-[#C5A880] mx-auto w-32 mb-12"
        ></motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-6 md:space-y-8 text-base md:text-xl text-gray-700 leading-relaxed font-light text-justify md:text-center"
        >
          <p>
            Welcome to <strong className="font-semibold text-[var(--color-navy)]">Cafe LUMNIA & Bakers</strong>, 
            your ultimate destination for an unparalleled culinary experience in Hyderabad. 
            Born from a profound passion for the culinary arts, LUMNIA was established with a singular vision: 
            to seamlessly blend the delicate, sophisticated art of baking with the vibrant, fiery spirit of authentic Asian cuisine.
          </p>
          <p>
            Our journey is rooted in an uncompromising commitment to premium quality. 
            Every morning, our master bakers craft exquisite cakes and pastries using only the finest imported ingredients, 
            from rich, velvety whipping cream to hand-selected fruit fillings. Simultaneously, our seasoned chefs 
            wield traditional woks to prepare authentic Chinese and Continental dishes, utilizing farm-fresh produce and bespoke spice blends.
          </p>
          <p>
            But LUMNIA is more than just superb taste—it is an experience. 
            Step into our carefully curated space and be enveloped by a pleasant, calm, and classy ambiance. 
            With eye-catching interiors and a warm, dedicated staff, we invite you to indulge in affordable luxury where every meal is a celebration.
          </p>
        </motion.div>
      </div>

      {/* A visual separator before the Info component */}
      <div className="max-w-7xl mx-auto px-4 mb-24">
        <div className="w-full h-64 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl relative">
          <img src="/hero.png" alt="Cafe Lumnia Interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
      </div>
      
      {/* Reusing the beautiful Info component for stats and contact info */}
      <Info />
    </div>
  );
}
