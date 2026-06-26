import React from 'react';
import { FaInstagram, FaFacebookF, FaTwitter, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-navy)] text-white pt-24 pb-10 border-t-4 border-[#C5A880]">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
        
        {/* Brand Column */}
        <div className="lg:pr-8">
          <h2 className="text-4xl font-serif mb-6 tracking-widest text-[#C5A880] font-bold">LUMNIA</h2>
          <p className="text-white/80 text-sm leading-relaxed mb-8">
            Experience the pinnacle of culinary excellence. From French-inspired artisan pastries to authentic, fiery Chinese wok dishes, Cafe LUMNIA crafts every meal into a celebration of premium taste.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A880] hover:text-[var(--color-navy)] transition-colors duration-300">
              <FaInstagram />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A880] hover:text-[var(--color-navy)] transition-colors duration-300">
              <FaFacebookF />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C5A880] hover:text-[var(--color-navy)] transition-colors duration-300">
              <FaTwitter />
            </a>
          </div>
        </div>
        
        {/* Quick Links Column */}
        <div>
          <h3 className="text-xl font-serif mb-6 text-white border-b border-white/20 pb-4 inline-block pr-10">Explore</h3>
          <ul className="space-y-4 text-white/80 text-sm font-light">
            <li><Link to="/" className="hover:text-[#C5A880] transition-colors flex items-center gap-2"><span className="text-[#C5A880]">&bull;</span> Home</Link></li>
            <li><Link to="/menu" className="hover:text-[#C5A880] transition-colors flex items-center gap-2"><span className="text-[#C5A880]">&bull;</span> Full Menu</Link></li>
            <li><Link to="/about" className="hover:text-[#C5A880] transition-colors flex items-center gap-2"><span className="text-[#C5A880]">&bull;</span> Our Story</Link></li>
            <li><Link to="/why-us" className="hover:text-[#C5A880] transition-colors flex items-center gap-2"><span className="text-[#C5A880]">&bull;</span> Why Choose Us</Link></li>
            <li><Link to="/franchise" className="hover:text-[#C5A880] transition-colors flex items-center gap-2"><span className="text-[#C5A880]">&bull;</span> Franchise</Link></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h3 className="text-xl font-serif mb-6 text-white border-b border-white/20 pb-4 inline-block pr-10">Contact Us</h3>
          <ul className="space-y-6 text-white/80 text-sm font-light">
            <li className="flex items-start gap-4">
              <FaMapMarkerAlt className="text-[#C5A880] mt-1 text-lg flex-shrink-0" />
              <span>V-48, 8, 58part,<br/>Hastinapuram South, Plot 240<br/>Hyderabad, Telangana 500079</span>
            </li>
            <li className="flex items-center gap-4">
              <FaPhoneAlt className="text-[#C5A880] text-lg flex-shrink-0" />
              <span>085229 42290</span>
            </li>
            <li className="flex items-center gap-4">
              <FaEnvelope className="text-[#C5A880] text-lg flex-shrink-0" />
              <span>contact@cafelumnia.com</span>
            </li>
          </ul>
        </div>

        {/* Operating Hours Column */}
        <div>
          <h3 className="text-xl font-serif mb-6 text-white border-b border-white/20 pb-4 inline-block pr-10">Opening Hours</h3>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <ul className="space-y-4 text-sm font-light text-white/90">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Mon - Fri</span>
                <span className="text-[#C5A880] font-semibold">10:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span>Saturday</span>
                <span className="text-[#C5A880] font-semibold">9:00 AM - 11:30 PM</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>Sunday</span>
                <span className="text-[#C5A880] font-semibold">9:00 AM - 11:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center text-white/40 text-sm font-light border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Cafe LUMNIA & Bakers. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
