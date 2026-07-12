import React, { useEffect } from 'react';

import { motion } from 'framer-motion';

export default function Franchise() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-32 pb-24 px-4 max-w-4xl mx-auto min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-serif mb-6 text-[var(--color-navy)]">Join Our Family</h1>
        <div className="h-1 bg-[#C5A880] mx-auto w-24 mb-6"></div>
        <p className="text-xl text-gray-600">Partner with Cafe LUMNIA and bring our premium taste to your city.</p>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-[var(--color-beige-dark)]">
        <h2 className="text-3xl font-serif mb-6 text-[var(--color-navy)]">Franchise Opportunities</h2>
        
        <div className="space-y-6 text-gray-700 leading-relaxed font-light mb-10">
          <p>
            Are you passionate about the food industry? Do you want to invest in a brand that is loved for its superb taste and classy ambiance? Cafe LUMNIA is rapidly expanding across India, and we are looking for dedicated franchise partners to join our family.
          </p>
          <p>
            Partnering with Cafe LUMNIA means you are never alone. We provide an end-to-end support system designed to guarantee your success:
          </p>
          <ul className="list-disc pl-6 space-y-2 font-normal text-[var(--color-navy)]">
            <li><strong>Comprehensive Training:</strong> Full training for your chefs and staff to maintain our 4.7-star standards.</li>
            <li><strong>Supply Chain Support:</strong> Direct access to our network of premium ingredient suppliers.</li>
            <li><strong>Marketing Assistance:</strong> Proven digital and local marketing strategies to drive footfall from day one.</li>
          </ul>
        </div>

        <form className="space-y-6 border-t border-[var(--color-beige-dark)] pt-10">
          <h3 className="text-2xl font-serif mb-6 text-[var(--color-navy)]">Apply Now</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-[var(--color-navy)]">Full Name</label>
              <input type="text" className="w-full bg-[var(--color-beige)] border border-[var(--color-beige-dark)] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C5A880] transition-colors" placeholder="Rahul Sharma" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-[var(--color-navy)]">Phone Number</label>
              <input type="tel" className="w-full bg-[var(--color-beige)] border border-[var(--color-beige-dark)] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C5A880] transition-colors" placeholder="+91 98765 43210" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-[var(--color-navy)]">Email Address</label>
            <input type="email" className="w-full bg-[var(--color-beige)] border border-[var(--color-beige-dark)] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C5A880] transition-colors" placeholder="rahul.sharma@example.in" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-[var(--color-navy)]">Proposed City/Location</label>
            <input type="text" className="w-full bg-[var(--color-beige)] border border-[var(--color-beige-dark)] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C5A880] transition-colors" placeholder="e.g. Jubilee Hills, Hyderabad" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2 text-[var(--color-navy)]">Message / Background</label>
            <textarea rows="5" className="w-full bg-[var(--color-beige)] border border-[var(--color-beige-dark)] rounded-lg px-4 py-3 focus:outline-none focus:border-[#C5A880] transition-colors resize-none" placeholder="Tell us about your business background and why you want to franchise with Cafe LUMNIA..."></textarea>
          </div>
          <button type="button" className="bg-[var(--color-navy)] text-white px-8 py-4 rounded-full font-semibold tracking-wide hover:bg-[#C5A880] transition-colors w-full shadow-lg hover:-translate-y-1 transform duration-300">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}
