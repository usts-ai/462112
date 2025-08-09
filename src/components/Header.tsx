import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [scrolled]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const navigationItems = [
    { name: 'Accueil', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Pour les chauffeurs', href: '#chauffeurs' },
    { name: 'Pour les clients', href: '#clients' },
    { name: 'Partenaires', href: '#partenaires' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 ${
        scrolled ? 'bg-white shadow-md' : 'bg-transparent'
      } transition-all duration-300`}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between">
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
            JOE
          </div>
          <span className={`ml-2 text-sm md:text-base font-semibold ${scrolled ? 'text-gray-700' : 'text-white'}`}>
            VTC
          </span>
        </motion.div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:block">
          <ul className="flex space-x-6">
            {navigationItems.map((item) => (
              <motion.li key={item.name}
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <a
                  href={item.href}
                  className={`font-medium text-sm ${
                    scrolled ? 'text-gray-700 hover:text-[#007BFF]' : 'text-white hover:text-[#40E0D0]'
                  } transition-colors duration-200`}
                >
                  {item.name}
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>

        {/* Télécharger Button */}
        <motion.div 
          className="hidden md:block"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <button className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-5 py-2 rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow duration-300 text-sm">
            Télécharger
          </button>
        </motion.div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            className={`p-2 rounded-md ${scrolled ? 'text-gray-700' : 'text-white'}`}
            aria-expanded="false"
          >
            <span className="sr-only">Ouvrir le menu</span>
            <svg
              className="w-6 h-6"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <motion.div
            className="absolute top-full left-0 right-0 bg-white shadow-lg rounded-b-lg py-4 md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ duration: 0.3 }}
          >
            <ul className="flex flex-col space-y-3 px-6">
              {navigationItems.map((item) => (
                <motion.li key={item.name}
                  whileHover={{ x: 5 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <a
                    href={item.href}
                    className="font-medium text-gray-700 hover:text-[#007BFF] block py-1"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.name}
                  </a>
                </motion.li>
              ))}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="pt-2"
              >
                <button className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white w-full px-5 py-2 rounded-full font-medium shadow-lg">
                  Télécharger
                </button>
              </motion.div>
            </ul>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
};

export default Header;
