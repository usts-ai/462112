import React from 'react';
import { motion } from 'framer-motion';

const ForDrivers: React.FC = () => {
  const benefits = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "100% de vos revenus",
      description: "Gardez l'intégralité de vos revenus, aucune commission prélevée sur vos courses."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Suivi en temps réel",
      description: "Visualisez vos statistiques et performances en temps réel via un tableau de bord complet."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      title: "Flexibilité totale",
      description: "Travaillez quand vous le souhaitez et gérez votre emploi du temps librement."
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      title: "Support dédié",
      description: "Une équipe dédiée pour vous accompagner et répondre à vos questions 7j/7."
    }
  ];

  // Statistiques animées
  const stats = [
    { value: '100%', label: 'De vos revenus' },
    { value: '+30%', label: 'De courses par semaine' },
    { value: '4.9/5', label: 'Satisfaction chauffeurs' },
    { value: '24/7', label: 'Assistance personnalisée' }
  ];

  return (
    <section id="chauffeurs" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
            Rejoignez nos chauffeurs partenaires
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Une plateforme conçue pour maximiser vos revenus et vous offrir des conditions de travail optimales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Votre réussite est notre priorité</h3>
            <p className="text-gray-600 mb-8">
              Chez JOE VTC, nous croyons qu'un chauffeur satisfait est la clé d'un service de qualité. 
              C'est pourquoi nous avons conçu notre plateforme pour vous offrir des avantages inégalés 
              et une expérience optimale.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start"
                >
                  <div className="flex-shrink-0 mr-4 text-[#007BFF]">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2 text-gray-800">{benefit.title}</h4>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-10"
            >
              <button className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white px-8 py-3 rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow duration-300">
                Devenir chauffeur
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-xl overflow-hidden shadow-2xl"
          >
            <img 
              src="https://images.pexels.com/photos/4389564/pexels-photo-4389564.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="Chauffeur JOE VTC" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Statistiques */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#0c2340] to-[#081628] rounded-2xl p-8 md:p-12 shadow-xl mt-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                viewport={{ once: true }}
                className="text-white"
              >
                <motion.div
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: [0.5, 1.2, 1] }}
                  transition={{ delay: index * 0.2, duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent"
                >
                  {stat.value}
                </motion.div>
                <p className="text-gray-300 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <h3 className="text-2xl font-bold mb-6 text-gray-800">
            Un tableau de bord conçu pour les chauffeurs
          </h3>
          <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
            Suivez vos performances, gérez vos revenus et optimisez votre activité grâce à notre interface intuitive.
          </p>
          <div className="relative rounded-xl overflow-hidden shadow-2xl mx-auto max-w-4xl">
            <img 
              src="https://images.pexels.com/photos/7911758/pexels-photo-7911758.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="Dashboard chauffeur JOE VTC" 
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#007BFF]/30 to-transparent"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ForDrivers;
