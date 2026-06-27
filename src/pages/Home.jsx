import React from 'react';
import Hero from '../components/Hero';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaStar, FaStarHalfAlt, FaQuoteLeft, FaCheckCircle } from 'react-icons/fa';

export default function Home() {
  const highlightCards = [
    { 
      title: 'Artisan Baking', 
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=1089&auto=format&fit=crop', 
      link: '/menu',
      desc: 'Masterfully crafted cakes and pastries using rich whipping cream and premium fruit fillings.'
    },
    { 
      title: 'Wok Masterpieces', 
      image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?q=80&w=1170&auto=format&fit=crop', 
      link: '/menu',
      desc: 'Authentic Chinese cuisine prepared with farm-fresh ingredients and traditional fiery wok techniques.'
    },
    { 
      title: 'Savory Starters', 
      image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1292&auto=format&fit=crop', 
      link: '/menu',
      desc: 'Hand-tossed, perfectly seasoned starters that blend spices in a symphony of premium flavors.'
    },
  ];

  const galleryImages = [
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1064&auto=format&fit=crop', // beautiful dessert
    '/Fried_rice.webp', // user's provided wok dish
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1081&auto=format&fit=crop', // pizza/continental
    '/Cake_4.webp', // user's provided cake
    'https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=1064&auto=format&fit=crop', // premium restaurant setting
    'https://images.unsplash.com/photo-1544025162-831e13fae498?q=80&w=1064&auto=format&fit=crop' // elegant pastry
  ];

  return (
    <div className="bg-[var(--color-beige)]">
      <Hero />

      {/* Promising & Attractive Storytelling Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-[#C5A880]/30 hidden md:block"></div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[var(--color-navy)] leading-tight">
              A Promise of <br/><span className="italic text-[#C5A880]">Perfection</span>
            </h2>
            <div className="h-1 bg-[#C5A880] w-24"></div>
            <p className="text-xl text-gray-700 leading-relaxed font-light">
              Welcome to a place where every bite tells a story. At Cafe LUMNIA, we believe that dining should be an escape—a moment of pure, uninterrupted pleasure. 
            </p>
            <p className="text-xl text-gray-700 leading-relaxed font-light">
              We started with a simple, unwavering promise: to never compromise. Whether it’s the velvety smoothness of our hand-whipped pastry cream, or the complex, fiery aromatics of our authentic Asian wok dishes, we pour our heart into every detail so you can savor perfection.
            </p>
            <div className="pt-6">
              <Link to="/about" className="text-[#C5A880] font-bold tracking-widest uppercase text-sm border-b-2 border-[#C5A880] pb-1 hover:text-[var(--color-navy)] hover:border-[var(--color-navy)] transition-colors">
                Discover Our Story
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?q=80&w=1287&auto=format&fit=crop" alt="Cafe Lumnia Perfection" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy)]/60 to-transparent"></div>
              <div className="absolute bottom-10 left-10 right-10">
                <p className="text-white text-2xl font-serif italic mb-2">"Taste the dedication in every layer."</p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-[var(--color-beige-dark)] rounded-full -z-10 blur-3xl opacity-50"></div>
          </motion.div>
        </div>
      </section>

      {/* Featured Highlights (Content Cards) */}
      <section className="py-24 px-4 max-w-7xl mx-auto border-t border-[var(--color-beige-dark)]">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-[var(--color-navy)] mb-8"
          >
            The Essence of <span className="italic text-[#C5A880]">LUMNIA</span>
          </motion.h2>
          <div className="h-1 bg-[#C5A880] mx-auto w-24 mb-8"></div>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            From the delicate art of French-inspired pastry baking to the robust, savory depths of authentic Asian cuisine, every dish at Cafe LUMNIA is a testament to our uncompromising standard of premium quality. 
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {highlightCards.map((card, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.8, ease: "easeOut" }}
              className="group flex flex-col bg-white rounded-3xl shadow-xl overflow-hidden border border-[var(--color-beige-dark)] hover:shadow-2xl transition-all duration-500"
            >
              <Link to={card.link} className="flex-grow flex flex-col h-full">
                <div className="relative h-72 w-full overflow-hidden">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10 duration-500" />
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                  />
                </div>
                <div className="p-10 flex flex-col flex-grow bg-white z-20 relative">
                  <h3 className="text-3xl font-serif text-[var(--color-navy)] mb-4">{card.title}</h3>
                  <p className="text-gray-600 leading-relaxed font-light mb-6 flex-grow">{card.desc}</p>
                  <span className="text-[#C5A880] font-semibold tracking-widest uppercase text-sm group-hover:text-[var(--color-navy)] transition-colors inline-flex items-center gap-2">
                    Explore Menu <span className="text-lg">&rarr;</span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Artisan Process Timeline */}
      <section className="py-24 bg-white px-4 border-y border-[var(--color-beige-dark)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#C5A880] uppercase tracking-widest text-sm font-bold mb-4 block">Our Process</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[var(--color-navy)] mb-8 leading-tight">
                Crafted with <br/><span className="italic text-[#C5A880]">Precision</span>
              </h2>
              <div className="space-y-10 mt-12">
                <div className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-[var(--color-navy)] flex items-center justify-center text-[var(--color-navy)] font-bold text-xl group-hover:bg-[var(--color-navy)] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <span className="font-serif text-lg">1</span>
                  </div>
                  <div>
                    <h4 className="text-2xl font-serif text-[var(--color-navy)] mb-2">Sourcing Ingredients</h4>
                    <p className="text-gray-600 leading-relaxed font-light">We partner with local farms and global premium suppliers to source the freshest fruits, richest creams, and most authentic spices.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-[var(--color-navy)] flex items-center justify-center text-[var(--color-navy)] font-bold text-xl group-hover:bg-[var(--color-navy)] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <span className="font-serif text-lg">2</span>
                  </div>
                  <div>
                    <h4 className="text-2xl font-serif text-[var(--color-navy)] mb-2">Masterful Execution</h4>
                    <p className="text-gray-600 leading-relaxed font-light">From achieving the perfect rise in our sponges to tossing the wok at extreme temperatures for the perfect 'wok hei', our chefs leave nothing to chance.</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-[var(--color-navy)] flex items-center justify-center text-[var(--color-navy)] font-bold text-xl group-hover:bg-[var(--color-navy)] group-hover:text-white transition-colors duration-300 shadow-sm">
                    <span className="font-serif text-lg">3</span>
                  </div>
                  <div>
                    <h4 className="text-2xl font-serif text-[var(--color-navy)] mb-2">Beautiful Plating</h4>
                    <p className="text-gray-600 leading-relaxed font-light">We believe we eat with our eyes first. Every dish is meticulously plated to ensure a visual feast before you even take a bite.</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl"
            >
              <img src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=1170&auto=format&fit=crop" alt="Chef crafting food" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy)]/80 to-transparent flex items-end p-12">
                <blockquote className="text-white text-2xl font-serif italic font-light">
                  "At LUMNIA, perfection is not an act, but a habit. We bridge the gap between delicate patisserie and bold Asian flavors."
                  <footer className="mt-4 text-sm uppercase tracking-widest text-[#C5A880] font-bold">— Executive Chef</footer>
                </blockquote>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-[var(--color-navy)] text-white px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% -20%, rgba(197,168,128,0.4) 0%, rgba(197,168,128,0) 70%)' }}></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <div className="flex justify-center text-[#C5A880] text-3xl mb-6 gap-2">
              <FaStar /><FaStar /><FaStar /><FaStar /><FaStarHalfAlt />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 text-[#C5A880] tracking-wide">4.7 Stars on Google</h2>
            <div className="h-1 bg-[#C5A880]/30 mx-auto w-24"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm"
            >
              <FaQuoteLeft className="text-3xl text-[#C5A880]/40 mb-6" />
              <p className="text-lg font-light italic leading-relaxed text-white/90 mb-6">"Delicious food, including pastries, pizza, and chicken biryani. We deeply appreciate the comfortable seating and atmosphere."</p>
              <div className="text-[#C5A880] font-semibold tracking-widest text-sm uppercase">— Local Diner</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm"
            >
              <FaQuoteLeft className="text-3xl text-[#C5A880]/40 mb-6" />
              <p className="text-lg font-light italic leading-relaxed text-white/90 mb-6">"A pleasant, calm, and classy ambiance with eye-catching interiors. Absolutely the perfect place for a relaxed dinner with family."</p>
              <div className="text-[#C5A880] font-semibold tracking-widest text-sm uppercase">— Google Local Guide</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm"
            >
              <FaQuoteLeft className="text-3xl text-[#C5A880]/40 mb-6" />
              <p className="text-lg font-light italic leading-relaxed text-white/90 mb-6">"Superb taste and very affordable prices, along with the friendly and helpful staff. Highly recommend the Chinese starters!"</p>
              <div className="text-[#C5A880] font-semibold tracking-widest text-sm uppercase">— Regular Customer</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[var(--color-navy)] mb-6">Visual Masterpieces</h2>
          <div className="h-1 bg-[#C5A880] mx-auto w-24 mb-6"></div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            A glimpse into the extraordinary dining experience and visual delight that awaits you at Cafe LUMNIA.
          </p>
        </div>
        
        {/* Strict aspect-ratio grid to ensure perfect organization */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {galleryImages.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="aspect-square overflow-hidden rounded-2xl shadow-lg border border-black/5 group cursor-pointer"
            >
              <img 
                src={img} 
                alt={`Cafe Luminia Gallery ${idx + 1}`} 
                className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-1 transition-transform duration-700 ease-out" 
              />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
