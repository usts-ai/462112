import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/1178683/pexels-photo-1178683.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
          alt="Taxi en ville" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c2340]/90 to-[#081628]/70"></div>
      </div>

      <div className="container mx-auto px-4 z-10 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
            >
              Votre trajet,{' '}
              <span className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
                votre expérience
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-200 mb-8"
            >
              L'application VTC engagée qui révolutionne vos déplacements à Lyon.
            </motion.p>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mb-8 space-y-3"
            >
              {[
                '0% de commission sur les courses',
                'Paiement en espèces ou carte',
                'Récompenses et cadeaux exclusifs',
                'Chauffeurs professionnels'
              ].map((feature, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                  className="flex items-center text-gray-200"
                >
                  <svg
                    className="w-5 h-5 mr-2 text-[#40E0D0]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {feature}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-wrap gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -5px rgba(0, 123, 255, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-8 py-3 rounded-full font-medium text-lg shadow-lg"
              >
                Réserver un VTC
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-3 rounded-full font-medium text-lg hover:bg-white/20 transition-colors duration-300"
              >
                Devenir chauffeur
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative h-[500px] md:h-auto flex justify-center mt-8 md:mt-0"
          >
            <div className="relative w-[300px] md:w-[350px]">
              {/* Phone mockup with app screenshot */}
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="relative z-20 rounded-[40px] overflow-hidden border-8 border-black shadow-2xl"
                style={{ transform: 'perspective(800px) rotateY(-5deg) rotateX(5deg)' }}
              >
                <img
                  src="https://images.pexels.com/photos/3714251/pexels-photo-3714251.jpeg?auto=compress&cs=tinysrgb&w=350&h=700&dpr=1"
                  alt="JOE VTC App"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#007BFF]/30 to-transparent"></div>
                
                {/* App Interface Mockup */}
                <div className="absolute inset-0 flex flex-col p-4">
                  <div className="bg-white/10 backdrop-blur-lg rounded-full h-8 w-32 mb-4"></div>
                  <div className="flex-1 flex flex-col justify-end">
                    <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4 mb-4">
                      <div className="h-4 w-3/4 bg-white/30 rounded mb-2"></div>
                      <div className="h-4 w-1/2 bg-white/30 rounded"></div>
                    </div>
                    <div className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] rounded-full p-3 flex justify-center">
                      <div className="h-5 w-24 bg-white/30 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative elements */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute top-[20%] -right-10 h-20 w-20 rounded-full bg-gradient-to-br from-[#007BFF] to-[#40E0D0] blur-xl opacity-80"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-[20%] -left-5 h-16 w-16 rounded-full bg-gradient-to-br from-[#40E0D0] to-[#007BFF] blur-xl opacity-80"
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-white/70"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <p className="text-sm mb-2">Découvrir plus</p>
          <svg 
            className="w-6 h-6" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth="2" 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
