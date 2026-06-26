import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About Us', path: '/about' },
    { name: 'Why Us', path: '/why-us' },
    { name: 'Franchise', path: '/franchise' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <nav className="fixed w-full z-50 transition-all duration-500 top-0 px-4 pt-6">
        <div className={`max-w-7xl mx-auto transition-all duration-500 rounded-full px-8 py-4 grid grid-cols-3 items-center ${
          scrolled || location.pathname !== '/' 
            ? 'bg-[var(--color-navy)]/90 backdrop-blur-md shadow-2xl border border-white/10' 
            : 'bg-transparent'
        }`}>
          
          <div className="flex justify-start">
            <Link to="/" className="text-[#C5A880] hover:text-white transition-colors relative z-50 group">
              <svg 
                className="w-10 h-10 transform transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-[180deg] group-hover:scale-110" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24" 
                strokeWidth="1.2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5zm0 7.5l-6.5-3.25L12 3.5l6.5 2.75L12 9.5zM2 12l10 5 10-5M2 17l10 5 10-5" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          {/* Desktop Menu - Centered Perfectly */}
          <div className="hidden lg:flex justify-center gap-10 items-center col-span-1 whitespace-nowrap">
            {links.map(link => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`relative text-[15px] font-semibold tracking-widest uppercase transition-all duration-300 group hover:-translate-y-1 inline-block ${
                  scrolled || location.pathname !== '/' ? 'text-white' : 'text-white/90'
                }`}
              >
                <span className={`hover:text-[#C5A880] ${location.pathname === link.path ? 'text-[#C5A880]' : ''}`}>
                  {link.name}
                </span>
                <span className={`absolute -bottom-2 left-0 w-full h-[2px] bg-[#C5A880] transform origin-left transition-transform duration-300 ${
                  location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}></span>
              </Link>
            ))}
          </div>

          {/* Action Button - Right Aligned */}
          <div className="hidden lg:flex justify-end">
            <Link to="/menu" className="bg-[#C5A880] text-[var(--color-navy)] px-8 py-3 rounded-full font-bold tracking-widest uppercase text-sm hover:bg-white hover:-translate-y-1 transform transition-all shadow-lg">
              Order Online
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="flex justify-end lg:hidden col-span-2">
            <button 
              className="text-[#C5A880] text-3xl relative z-50 focus:outline-none" 
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at top right)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-[var(--color-navy)] flex flex-col justify-center items-center"
          >
            <div className="flex flex-col text-center gap-8 text-2xl font-serif tracking-widest text-white">
              {links.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + (index * 0.1) }}
                >
                  <Link 
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`hover:text-[#C5A880] transition-colors ${location.pathname === link.path ? 'text-[#C5A880]' : ''}`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-8"
              >
                <Link 
                  to="/menu" 
                  onClick={() => setIsOpen(false)}
                  className="bg-[#C5A880] text-[var(--color-navy)] px-10 py-4 rounded-full font-bold tracking-widest uppercase text-lg"
                >
                  Order Online
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
