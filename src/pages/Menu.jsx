import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaFireAlt, FaLeaf } from 'react-icons/fa';

const menuData = {
  pastries: [
    { id: 'pineapple', name: 'Pineapple', price: '50', image: 'https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?q=80&w=800&auto=format&fit=crop', desc: 'Fresh tropical pineapple layers.', isVeg: true },
    { id: 'strawberry', name: 'Strawberry', price: '60', image: 'https://images.unsplash.com/photo-1611293388250-580b08c4a145?q=80&w=800&auto=format&fit=crop', desc: 'Rich strawberry compote and cream.', isVeg: true },
    { id: 'chocolate', name: 'Chocolate', price: '60', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop', desc: 'Decadent dark chocolate ganache.', isVeg: true },
    { id: 'redvelvet', name: 'Red Velvet', price: '110', image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?q=80&w=800&auto=format&fit=crop', desc: 'Classic velvety sponge with cream cheese.', isVeg: true },
    { id: 'truffle', name: 'Truffle', price: '100', image: '/Cake_4.webp', desc: 'Intense and rich chocolate truffle.', isVeg: true },
    { id: 'rasmalai', name: 'Rasmalai', price: '70', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop', desc: 'Fusion pastry with traditional flavors.', isVeg: true },
  ],
  chinese: [
    { id: 'veg-fried-rice', name: 'Veg Fried Rice', price: '139', image: '/Fried_rice.webp', desc: 'Classic wok-tossed fried rice.', isVeg: true },
    { id: 'schezwan-chicken-noodles', name: 'Schezwan Chicken Noodles', price: '189', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=800&auto=format&fit=crop', desc: 'Fiery noodles with tender chicken.', isVeg: false },
    { id: 'chicken-65', name: 'Chicken 65', price: '179', image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?q=80&w=800&auto=format&fit=crop', desc: 'Spicy, deep-fried chicken starter.', isVeg: false },
    { id: 'veg-manchuria', name: 'Veg Manchuria', price: '129', image: '/Manchuria.jpeg', desc: 'Crispy veggie balls in tangy sauce.', isVeg: true },
    { id: 'veg-hakka-noodles', name: 'Veg Hakka Noodles', price: '139', image: '/Noodles.jpeg', desc: 'Traditional Hakka style noodles.', isVeg: true },
    { id: 'paneer-majestic', name: 'Paneer Majestic', price: '219', image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop', desc: 'Rich, spiced paneer dry preparation.', isVeg: true },
  ],
  continental: [
    { id: 'exotica-pizza', name: 'Exotica Pizza', price: '159', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop', desc: 'Loaded with exotic fresh vegetables.', isVeg: true },
    { id: 'peri-peri-paneer-pizza', name: 'Peri-Peri Paneer Pizza', price: '199', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop', desc: 'Spicy peri-peri with soft paneer cubes.', isVeg: true },
    { id: 'margaretta-pizza', name: 'Margaretta Pizza', price: '239', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop', desc: 'Classic cheese and fresh basil.', isVeg: true },
    { id: 'bbq-chicken-pizza', name: 'BBQ Chicken Pizza', price: '259', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop', desc: 'Loaded with BBQ chicken chunks and cheese.', isVeg: false },
  ]
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState('pastries');
  const [dietaryFilter, setDietaryFilter] = useState('all'); // all, veg, non-veg

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    setDietaryFilter('all');
  }, [activeTab]);

  const tabs = [
    { id: 'pastries', label: 'Pastries & Cakes' },
    { id: 'chinese', label: 'Chinese Cuisine' },
    { id: 'continental', label: 'Continental (Pizza)' }
  ];

  return (
    <div className="pt-40 pb-24 px-4 max-w-7xl mx-auto min-h-screen bg-[var(--color-beige)] overflow-hidden">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-6 text-[var(--color-navy)] leading-tight">
          Explore Our <span className="italic text-[#C5A880]">Menu</span>
        </h1>
        <div className="h-1 bg-[#C5A880] mx-auto w-24 mb-10"></div>
        
        <div className="max-w-3xl mx-auto space-y-6 text-base md:text-lg text-gray-700 font-light leading-relaxed">
          <p>
            Every dish at Cafe LUMNIA is a masterpiece waiting to be savored. We believe that true culinary excellence begins with the finest ingredients. 
          </p>
          <p>
            Our pastries are crafted daily using rich, velvety whipping cream and imported fruit fillings, while our Asian selection is prepared in blazing hot woks with farm-fresh vegetables and authentic, bold spices. Browse our selection and prepare for an unforgettable dining experience.
          </p>
        </div>
      </div>

      {/* Elegant Tabs with Framer Motion Layout - Mobile Scrollable */}
      <div className="flex justify-start md:justify-center overflow-x-auto no-scrollbar w-full pb-4 mb-4">
        <div className="flex gap-2 p-2 bg-white rounded-full shadow-md border border-[var(--color-beige-dark)] min-w-max mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-6 py-2.5 md:px-8 md:py-3 rounded-full text-xs md:text-sm font-semibold tracking-widest uppercase transition-colors duration-300 ${
                activeTab === tab.id ? 'text-white' : 'text-[var(--color-navy)] hover:text-[#C5A880]'
              }`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="active-tab"
                  className="absolute inset-0 bg-[var(--color-navy)] rounded-full shadow-lg"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {(activeTab === 'chinese' || activeTab === 'continental') && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex justify-center gap-3 mb-10 overflow-hidden"
          >
            <button 
              onClick={() => setDietaryFilter('all')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors border ${dietaryFilter === 'all' ? 'bg-[var(--color-navy)] text-white border-[var(--color-navy)]' : 'bg-transparent text-gray-500 border-gray-300 hover:border-[var(--color-navy)] hover:text-[var(--color-navy)]'}`}
            >
              All
            </button>
            <button 
              onClick={() => setDietaryFilter('veg')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors border flex items-center gap-2 ${dietaryFilter === 'veg' ? 'bg-green-600 text-white border-green-600' : 'bg-transparent text-green-600 border-green-200 hover:border-green-600 hover:bg-green-50'}`}
            >
              <div className="w-2 h-2 rounded-full bg-current"></div> Veg
            </button>
            <button 
              onClick={() => setDietaryFilter('non-veg')}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors border flex items-center gap-2 ${dietaryFilter === 'non-veg' ? 'bg-red-600 text-white border-red-600' : 'bg-transparent text-red-600 border-red-200 hover:border-red-600 hover:bg-red-50'}`}
            >
              <div className="w-2 h-2 bg-current rotate-45"></div> Non-Veg
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visual Card Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menuData[activeTab].filter(item => {
            if (dietaryFilter === 'all') return true;
            if (dietaryFilter === 'veg') return item.isVeg;
            if (dietaryFilter === 'non-veg') return !item.isVeg;
            return true;
          }).map((item, index) => (
            <Link 
              to={`/menu/${activeTab}/${item.id}`} 
              key={index} 
              className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-xl border border-[var(--color-beige-dark)] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors z-10 duration-500" />
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" 
                />
                <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg">
                  <span className="font-semibold text-lg text-[var(--color-navy)]">₹{item.price}</span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow bg-white z-20 relative">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif text-[var(--color-navy)] group-hover:text-[#C5A880] transition-colors">{item.name}</h3>
                </div>
                <p className="text-gray-500 font-light leading-relaxed flex-grow">{item.desc}</p>
                <div className="mt-6 flex items-center justify-between border-t border-[var(--color-beige-dark)] pt-4">
                  <span className="text-xs uppercase tracking-widest font-bold text-[#C5A880]">View Details</span>
                  <div className="flex gap-2">
                    {item.isVeg === false ? <FaFireAlt className="text-red-500/80 text-lg" /> : <FaLeaf className="text-green-500/80 text-lg" />}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
