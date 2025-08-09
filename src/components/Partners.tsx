import React from 'react';
import { motion } from 'framer-motion';

const Partners: React.FC = () => {
  const partners = [
    {
      name: "Restaurant Le Lyonnais",
      logo: "https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=150&h=100&dpr=1",
      discount: "15% de réduction",
      category: "Restauration"
    },
    {
      name: "Café des Arts",
      logo: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=150&h=100&dpr=1",
      discount: "Un café offert",
      category: "Restauration"
    },
    {
      name: "Cinéma Lumière",
      logo: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=150&h=100&dpr=1",
      discount: "Tarif réduit",
      category: "Loisirs"
    },
    {
      name: "Spa Wellness",
      logo: "https://images.pexels.com/photos/3188/love-romantic-bath-candlelight.jpg?auto=compress&cs=tinysrgb&w=150&h=100&dpr=1",
      discount: "20% sur les soins",
      category: "Bien-être"
    },
    {
      name: "Boutique Mode",
      logo: "https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=150&h=100&dpr=1",
      discount: "10% sur tout",
      category: "Shopping"
    },
    {
      name: "Fitness Club",
      logo: "https://images.pexels.com/photos/4162487/pexels-photo-4162487.jpeg?auto=compress&cs=tinysrgb&w=150&h=100&dpr=1",
      discount: "1 séance offerte",
      category: "Sport"
    }
  ];

  return (
    <section id="partenaires" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
            Nos partenaires commerciaux
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Profitez d'avantages exclusifs chez nos partenaires locaux à Lyon, simplement en étant client JOE VTC.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {partners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            >
              <div className="h-40 bg-gray-100 overflow-hidden">
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                  {partner.category}
                </span>
                <h3 className="text-xl font-bold mt-2 mb-1 text-gray-800">{partner.name}</h3>
                <p className="text-[#007BFF] font-medium mb-3">{partner.discount}</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white py-2 rounded-lg font-medium"
                >
                  Voir l'offre
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#0c2340] to-[#081628] rounded-2xl overflow-hidden shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-12">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="text-2xl font-bold mb-4 text-white"
              >
                Devenez partenaire JOE VTC
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-gray-300 mb-6"
              >
                Rejoignez notre réseau de partenaires et bénéficiez d'une visibilité accrue auprès de notre clientèle en pleine croissance. 
                Nous mettons en place des partenariats sur-mesure qui correspondent à vos objectifs.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h4 className="font-semibold text-white mb-3">Avantages partenaires :</h4>
                <ul className="space-y-2 text-gray-300 mb-6">
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path>
                    </svg>
                    Visibilité auprès de notre communauté
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path>
                    </svg>
                    Augmentation de votre trafic client
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path>
                    </svg>
                    Mise en avant sur notre application
                  </li>
                  <li className="flex items-center">
                    <svg className="w-5 h-5 mr-2 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path>
                    </svg>
                    Statistiques et analyses des conversions
                  </li>
                </ul>
              </motion.div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#007BFF] px-6 py-3 rounded-full font-medium shadow-md hover:shadow-lg transition-shadow duration-300"
              >
                Devenir partenaire
              </motion.button>
            </div>
            <div className="hidden lg:block">
              <img 
                src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Partenariat commercial" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-bold mb-6 text-gray-800">
            Ils nous font confiance
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
            {/* Logos de marques partenaires en noir et blanc */}
            {[1, 2, 3, 4, 5].map((_, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
                className="grayscale hover:grayscale-0 transition-all duration-300"
              >
                <div className="h-16 w-24 bg-gray-200 rounded flex items-center justify-center">
                  <span className="font-bold text-gray-500">Logo {index + 1}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;
