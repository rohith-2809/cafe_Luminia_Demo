import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFireAlt, FaLeaf, FaSnowflake } from 'react-icons/fa';

// Mock data to map categories to the provided images
const categoryImages = {
  pastries: ['/Cake_2.webp', '/Cake_3.jpeg', '/Cake_4.webp', '/images.jpeg'],
  chinese: ['/Fried_rice.webp', '/Noodles.jpeg', '/Manchuria.jpeg'],
  continental: ['/hero.png', '/images.jpeg', '/Cake_4.webp'] // fallback images for pizza since none provided
};

const getDescriptions = (category, itemId) => {
  const itemFormattedName = itemId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  
  if (category === 'pastries') {
    return {
      main: `Indulge in our exquisite ${itemFormattedName}. This masterpiece is meticulously crafted by our expert bakers, utilizing only the finest imported ingredients to ensure a symphony of sweet, rich flavors.`,
      secondary: `Every slice reveals layers of incredibly moist sponge cake, generously slathered with our signature rich whipping cream. We exclusively use premium-quality fruit fillings to provide a natural, refreshing tang that perfectly balances the sweetness. Perfect for celebrations or a luxurious personal treat.`
    };
  } else if (category === 'chinese') {
    return {
      main: `Experience the intense, authentic taste of our ${itemFormattedName}. Expertly tossed in blazing hot woks by our seasoned culinary team to achieve that elusive, smoky "wok hei" flavor.`,
      secondary: `We start with farm-fresh, crisp vegetables and the highest quality proteins, stir-frying them rapidly to lock in moisture and crunch. Infused with our proprietary blend of fiery traditional spices and savory sauces, this dish delivers a robust, unforgettable Asian dining experience.`
    };
  } else {
    return {
      main: `Savor the ultimate comfort of our ${itemFormattedName}. A beautiful fusion of authentic Continental baking techniques with vibrant, fresh, and zesty toppings.`,
      secondary: `We take immense pride in our pizza base, which is prepared fresh in-house every single day to guarantee the perfect thin, crispy crust. Generously layered with a rich tomato concasse, premium mozzarella cheese, and the finest hand-picked toppings, then baked to bubbly, golden perfection.`
    };
  }
};

export default function MenuItemDetail() {
  const { category, itemId } = useParams();
  
  // Scroll to top when loading
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const itemName = itemId ? itemId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) : 'Menu Item';
  const images = categoryImages[category] || categoryImages['pastries'];
  const desc = getDescriptions(category, itemId);

  return (
    <div className="pt-40 pb-32 px-4 max-w-7xl mx-auto min-h-screen bg-[var(--color-beige)]">
      <Link to="/menu" className="inline-flex items-center gap-2 mb-12 text-[#C5A880] hover:text-[var(--color-navy)] transition-colors font-semibold tracking-widest uppercase text-sm">
        <span className="text-lg">&larr;</span> Back to Full Menu
      </Link>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* Images Column (Takes up 7 cols on large screens) */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-[var(--color-beige-dark)]"
          >
            <img src={images[0]} alt={itemName} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
          </motion.div>
          
          <div className="grid grid-cols-3 gap-6">
            {images.slice(1, 4).map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + (idx * 0.1), duration: 0.6 }}
                className="aspect-square rounded-2xl overflow-hidden shadow-lg border border-[var(--color-beige-dark)] cursor-pointer group"
              >
                <img src={img} alt={`${itemName} view ${idx + 2}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info Column (Takes up 5 cols on large screens) */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1 bg-[#C5A880]/20 text-[#C5A880] rounded-full uppercase tracking-widest text-xs font-bold mb-6">
              {category}
            </span>
            <h1 className="text-5xl lg:text-6xl font-serif mb-6 text-[var(--color-navy)] leading-tight">
              {itemName}
            </h1>
            <div className="text-4xl font-semibold mb-10 text-[var(--color-navy)]">
              ₹ {category === 'pastries' ? '70 - 110' : '150 - 250'}
            </div>
            
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed font-light mb-12">
              <p>{desc.main}</p>
              <p>{desc.secondary}</p>
            </div>

            <button className="bg-[var(--color-navy)] text-white px-12 py-5 rounded-full text-lg font-semibold tracking-wide hover:bg-[#C5A880] transition-colors w-full shadow-2xl hover:-translate-y-1 transform duration-300">
              Order Online Now
            </button>
            
            <div className="mt-16 pt-8 border-t border-[var(--color-beige-dark)] space-y-4">
              <div className="flex items-center gap-4 text-gray-600">
                <div className="w-10 h-10 rounded-full bg-[var(--color-navy)]/10 flex items-center justify-center text-[var(--color-navy)]">
                  <FaLeaf />
                </div>
                <p className="text-sm"><strong>Dietary Customization:</strong> Available upon request.</p>
              </div>
              <div className="flex items-center gap-4 text-gray-600">
                <div className="w-10 h-10 rounded-full bg-[var(--color-navy)]/10 flex items-center justify-center text-[var(--color-navy)]">
                  <FaFireAlt />
                </div>
                <p className="text-sm"><strong>Preparation:</strong> Made fresh to order daily.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
