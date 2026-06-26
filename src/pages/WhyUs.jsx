import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGem, FaSmileBeam, FaLeaf, FaWallet, FaFireAlt, FaBirthdayCake } from 'react-icons/fa';

export default function WhyUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const reasons = [
    {
      icon: <FaGem />,
      title: 'Uncompromising Quality',
      desc: 'We source only the finest, premium ingredients globally and locally. From hand-selected fresh fruits for our pastries to authentic, bold spices for our Chinese woks, quality is our absolute priority.'
    },
    {
      icon: <FaLeaf />,
      title: 'Classy & Serene Ambiance',
      desc: 'Step into a meticulously designed environment. Our eye-catching interiors and calm atmosphere provide the perfect backdrop for romantic dinners, family gatherings, or quiet coffee breaks.'
    },
    {
      icon: <FaWallet />,
      title: 'Accessible Luxury',
      desc: 'We firmly believe that a premium dining experience shouldn’t be exclusive. We offer our high-quality, beautifully plated dishes at remarkably affordable prices.'
    },
    {
      icon: <FaSmileBeam />,
      title: 'Exceptional Hospitality',
      desc: 'Our staff is trained to anticipate your needs. We pride ourselves on offering warm, friendly, and deeply attentive service that makes every guest feel like royalty.'
    },
    {
      icon: <FaFireAlt />,
      title: 'Masterful Techniques',
      desc: 'Our chefs are masters of their craft. Whether it is achieving the perfect "wok hei" (breath of the wok) in our fried rice or baking a flawlessly moist truffle cake.'
    },
    {
      icon: <FaBirthdayCake />,
      title: 'Perfect for Celebrations',
      desc: 'From custom-designed cakes that steal the show to catering options that leave your guests in awe, Cafe LUMNIA is the ultimate partner for your special moments.'
    }
  ];

  return (
    <div className="pt-40 pb-32 px-4 max-w-7xl mx-auto min-h-screen bg-[var(--color-beige)]">
      <div className="text-center mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl lg:text-7xl font-serif mb-8 text-[var(--color-navy)] leading-tight"
        >
          Why Choose <span className="italic text-[#C5A880]">LUMNIA</span>?
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="h-1 bg-[#C5A880] mx-auto w-32 mb-10"
        ></motion.div>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed font-light mb-6 text-justify md:text-center"
        >
          In a city bustling with culinary options, Cafe LUMNIA stands apart as a sanctuary of taste and elegance. We don't just serve food; we craft unforgettable dining experiences that engage all your senses. From the moment you walk through our doors, you are enveloped in a world where premium quality meets accessible luxury.
        </motion.p>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed font-light italic"
        >
          Discover the core pillars of excellence that have earned us a stellar 4.7-star rating from hundreds of delighted guests.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
        {reasons.map((reason, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1, duration: 0.7 }}
            className="flex flex-col h-full bg-white p-10 rounded-3xl shadow-xl border border-[var(--color-beige-dark)] hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#C5A880]/10 text-[#C5A880] text-4xl mb-8">
              {reason.icon}
            </div>
            <h3 className="text-3xl font-serif mb-6 text-[var(--color-navy)]">{reason.title}</h3>
            <p className="text-gray-600 leading-relaxed text-lg font-light flex-grow">
              {reason.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
