import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaClock } from 'react-icons/fa';

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-serif mb-6 text-[var(--color-navy)]">Contact Us</h1>
        <div className="h-1 bg-[#C5A880] mx-auto w-24 mb-6"></div>
        <p className="text-xl text-gray-600">We'd love to hear from you. Order online, call us, or visit our cafe.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-[var(--color-beige-dark)] flex items-start gap-6">
            <div className="bg-[var(--color-navy)] text-white p-4 rounded-full text-xl flex-shrink-0">
              <FaMapMarkerAlt />
            </div>
            <div>
              <h3 className="text-2xl font-serif mb-2">Our Location</h3>
              <p className="text-gray-600 leading-relaxed">
                V-48, 8, 58part<br />
                Hastinapuram South, Plot Number 240<br />
                Hyderabad, Telangana 500079
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl border border-[var(--color-beige-dark)] flex items-start gap-6">
            <div className="bg-[#C5A880] text-[var(--color-navy)] p-4 rounded-full text-xl flex-shrink-0">
              <FaPhoneAlt />
            </div>
            <div>
              <h3 className="text-2xl font-serif mb-2">Call Us</h3>
              <p className="text-gray-600 leading-relaxed">
                Order online or call us directly.<br />
                <span className="font-bold text-lg text-[var(--color-navy)]">085229 42290</span>
              </p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl border border-[var(--color-beige-dark)] flex items-start gap-6">
            <div className="bg-[var(--color-navy)] text-white p-4 rounded-full text-xl flex-shrink-0">
              <FaClock />
            </div>
            <div>
              <h3 className="text-2xl font-serif mb-2">Opening Hours</h3>
              <p className="text-gray-600 leading-relaxed">
                Open Every Day<br />
                10:00 AM - 11:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Map Placeholder / Image */}
        <div className="h-full min-h-[400px] bg-white rounded-3xl shadow-xl overflow-hidden relative">
           <img src="/hero.png" alt="Cafe Location" className="absolute inset-0 w-full h-full object-cover opacity-80" />
           <div className="absolute inset-0 bg-[var(--color-navy)]/40 flex items-center justify-center p-8 text-center backdrop-blur-[2px]">
             <div>
               <h3 className="text-white text-3xl font-serif mb-4">Visit Cafe LUMNIA</h3>
               <button className="bg-white text-[var(--color-navy)] px-8 py-3 rounded-full font-bold hover:bg-[#C5A880] hover:text-white transition-colors">
                 Get Directions
               </button>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}
