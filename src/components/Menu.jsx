import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const menuData = {
  pastries: [
    { name: 'Pineapple', price: '50' },
    { name: 'Strawberry', price: '60' },
    { name: 'Butterscotch', price: '60' },
    { name: 'Chocolate', price: '60' },
    { name: 'Kitkat', price: '70' },
    { name: 'Oreo', price: '70' },
    { name: 'Pista', price: '70' },
    { name: 'Blueberry', price: '70' },
    { name: 'Whiteforest', price: '70' },
    { name: 'Blackforest', price: '70' },
    { name: 'Honeyalmond', price: '80' },
    { name: 'White Truffle', price: '80' },
    { name: 'Truffle', price: '100' },
    { name: 'Dutch', price: '110' },
    { name: 'Rasmalai', price: '70' },
    { name: 'Redvelvet', price: '110' },
  ],
  chinese: [
    { name: 'Veg Fried Rice', price: '139' },
    { name: 'Schezwan Chicken Rice', price: '189' },
    { name: 'Veg Hakka Noodles', price: '139' },
    { name: 'Schezwan Chicken Noodles', price: '189' },
    { name: 'Chicken 65', price: '179' },
    { name: 'Chicken Manchuria', price: '169' },
    { name: 'Veg Manchuria', price: '129' },
    { name: 'Paneer Majestic', price: '219' },
  ],
  continental: [
    { name: 'Exotica Pizza', price: '159' },
    { name: 'Onion Pizza', price: '159' },
    { name: 'Golden Harvestcorn Pizza', price: '169' },
    { name: 'Tropical Pineapple Pizza', price: '169' },
    { name: 'Peri-Peri Paneer Pizza', price: '199' },
    { name: 'Margaretta Pizza', price: '239' },
    { name: 'Paneer Tikka Pizza', price: '239' },
    { name: 'BBQ Paneer Pizza', price: '239' },
    { name: 'Farmers Delight', price: '249' },
    { name: 'Mexican Spiced Paneer', price: '249' },
  ]
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState('pastries');

  const tabs = [
    { id: 'pastries', label: 'Pastries & Cakes' },
    { id: 'chinese', label: 'Chinese Cuisine' },
    { id: 'continental', label: 'Continental (Pizza)' }
  ];

  const getNote = () => {
    switch (activeTab) {
      case 'pastries': return "+10 rs for all eggless pastries. All our cakes and pastries are crafted using premium-quality fruit fillings and rich whipping cream.";
      case 'continental': return "We use the finest ingredients and prepare our pizza base fresh in-house, every day.";
      default: return "";
    }
  };

  return (
    <section id="menu" className="py-24 bg-white text-[var(--color-navy)] px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif mb-4"
          >
            Our Menu
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '100px' }}
            viewport={{ once: true }}
            className="h-1 bg-[#C5A880] mx-auto"
          />
        </div>

        {/* Custom Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-3 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-[var(--color-navy)] text-white shadow-lg' 
                  : 'bg-[var(--color-beige)] text-[var(--color-navy)] hover:bg-[var(--color-beige-dark)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Menu Items with Animation */}
        <div className="bg-[var(--color-beige)] p-8 md:p-12 rounded-3xl shadow-sm border border-[var(--color-beige-dark)] min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6"
            >
              {menuData[activeTab].map((item, index) => (
                <div key={index} className="flex justify-between items-end border-b border-[var(--color-navy)]/20 pb-2 group">
                  <span className="font-serif text-lg group-hover:text-[#C5A880] transition-colors">{item.name}</span>
                  <span className="font-semibold text-lg">₹{item.price}</span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Special Notes */}
          <AnimatePresence mode="wait">
            {getNote() && (
              <motion.div
                key={`note-${activeTab}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-12 text-center text-sm font-serif italic text-gray-600 max-w-2xl mx-auto"
              >
                — {getNote()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
