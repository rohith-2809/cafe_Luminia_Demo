import React from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaStarHalfAlt, FaMapMarkerAlt, FaPhoneAlt, FaClock } from 'react-icons/fa';

export default function Info() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-24 bg-[var(--color-beige)] text-[var(--color-navy)] px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
        >
          {/* Left: Text & Vibe */}
          <div className="space-y-8">
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
                A Symphony of <br/><span className="text-[#C5A880] italic">Superb Taste</span> & Classy Ambiance
              </h2>
              <p className="text-lg leading-relaxed text-gray-700">
                Diners love our delicious food, including premium pastries, freshly baked pizza, and authentic Chinese cuisine. Step into a pleasant, calm, and classy environment with eye-catching interiors. Experience high-quality dining at very affordable prices, served by our friendly and helpful staff.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-[var(--color-beige-dark)]">
              <div className="flex text-[#C5A880] text-xl">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStarHalfAlt />
              </div>
              <div>
                <p className="text-2xl font-bold font-serif">4.7</p>
                <p className="text-sm text-gray-500">Based on 4,754 Google Reviews</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <motion.div variants={itemVariants} className="bg-[var(--color-navy)] text-white p-8 rounded-2xl flex flex-col items-start gap-4 hover:-translate-y-2 transition-transform duration-300 shadow-xl">
              <div className="bg-[#C5A880]/20 p-4 rounded-full text-[#C5A880]">
                <FaMapMarkerAlt size={24} />
              </div>
              <div>
                <h3 className="text-xl font-serif mb-2">Location</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  V-48, 8, 58part<br/>
                  Hyderabad, Telangana<br/>
                  500079
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white p-8 rounded-2xl flex flex-col items-start gap-4 hover:-translate-y-2 transition-transform duration-300 shadow-xl border border-[var(--color-beige-dark)]">
              <div className="bg-[var(--color-navy)]/10 p-4 rounded-full text-[var(--color-navy)]">
                <FaPhoneAlt size={24} />
              </div>
              <div>
                <h3 className="text-xl font-serif mb-2">Contact</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  Order online or call us directly.
                </p>
                <p className="font-bold text-lg">085229 42290</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-white sm:col-span-2 p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 hover:-translate-y-2 transition-transform duration-300 shadow-xl border border-[var(--color-beige-dark)]">
              <div className="flex items-center gap-4">
                <div className="bg-[#C5A880]/20 p-4 rounded-full text-[#C5A880]">
                  <FaClock size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-serif mb-1">Open Every Day</h3>
                  <p className="text-gray-600 text-sm">Serving fresh flavors daily.</p>
                </div>
              </div>
              <button className="bg-[var(--color-navy)] text-white px-8 py-3 rounded-full hover:bg-[var(--color-navy-light)] transition-colors font-semibold tracking-wide w-full sm:w-auto">
                Order Online
              </button>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
