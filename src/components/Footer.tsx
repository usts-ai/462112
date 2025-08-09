import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: 'Services',
      links: [
        { name: 'Réservation VTC', href: '#' },
        { name: 'Courses régulières', href: '#' },
        { name: 'Transport aéroport', href: '#' },
        { name: 'Transport événementiel', href: '#' }
      ]
    },
    {
      title: 'Découvrir',
      links: [
        { name: 'Notre histoire', href: '#' },
        { name: 'Engagement social', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Témoignages', href: '#' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Centre d\'aide', href: '#' },
        { name: 'FAQ', href: '#' },
        { name: 'Nous contacter', href: '#' },
        { name: 'CGU', href: '#' }
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-br from-[#0c2340] to-[#081628] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div className="mb-6">
              <div className="flex items-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
                  JOE
                </div>
                <span className="ml-2 text-white text-base font-semibold">VTC</span>
              </div>
              <p className="mt-4 text-gray-300 text-sm leading-relaxed">
                JOE est une application VTC/TAXI engagée, sans commission sur les courses et avec des fonctionnalités innovantes comme la roue à cadeaux pour les clients.
              </p>
            </div>

            <div className="flex space-x-4 mt-6">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                <motion.a
                  key={social}
                  href={`#${social}`}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="h-9 w-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-gradient-to-r hover:from-[#007BFF] hover:to-[#40E0D0] transition-colors duration-300"
                >
                  <span className="sr-only">{social}</span>
                  <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    {/* Simplified social media icon */}
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zm0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8z" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-white font-semibold mb-4 text-lg">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <motion.li key={link.name} whileHover={{ x: 3 }} transition={{ duration: 0.2 }}>
                    <a href={link.href} className="text-gray-300 hover:text-white text-sm transition-colors duration-200">
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Download Apps */}
        <motion.div
          className="mt-12 py-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="mb-6 md:mb-0">
            <h3 className="text-white font-semibold mb-4 text-center md:text-left">Téléchargez notre application</h3>
            <div className="flex space-x-4 justify-center md:justify-start">
              <motion.a
                href="#app-store"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black rounded-lg px-4 py-2 flex items-center space-x-2"
              >
                <span className="text-xs">Télécharger sur</span>
                <span className="font-semibold">App Store</span>
              </motion.a>
              <motion.a
                href="#google-play"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-black rounded-lg px-4 py-2 flex items-center space-x-2"
              >
                <span className="text-xs">Disponible sur</span>
                <span className="font-semibold">Google Play</span>
              </motion.a>
            </div>
          </div>
          <div>
            <p className="text-gray-300 text-sm text-center md:text-left">
              Paiement sécurisé, en espèces ou par carte
            </p>
            <div className="flex justify-center md:justify-start space-x-3 mt-3">
              <img src="https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg?auto=compress&cs=tinysrgb&w=50&h=30&dpr=1" alt="Paiement sécurisé" className="h-6 object-contain" />
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} JOE VTC. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors duration-200">Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Cookies</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Mentions légales</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
