import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] bg-clip-text text-transparent">
            Contactez-nous
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Vous avez une question, une suggestion ou besoin d'assistance ? Notre équipe est à votre écoute.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Envoyez-nous un message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent transition-colors duration-200"
                    placeholder="Votre nom"
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent transition-colors duration-200"
                    placeholder="Votre email"
                  />
                </motion.div>
              </div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent transition-colors duration-200"
                  placeholder="Sujet de votre message"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent transition-colors duration-200 resize-none"
                  placeholder="Votre message"
                ></textarea>
              </motion.div>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px -5px rgba(0, 123, 255, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white w-full py-3 rounded-lg font-medium shadow-md"
              >
                Envoyer le message
              </motion.button>
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:pl-8"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-800">Informations de contact</h3>
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#007BFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-medium text-gray-800">Téléphone</h4>
                  <p className="text-gray-600 mt-1">+33 4 XX XX XX XX</p>
                  <p className="text-gray-500 text-sm">Lun-Ven, 9h-19h</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#007BFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-medium text-gray-800">Email</h4>
                  <p className="text-gray-600 mt-1">contact@joe-vtc.fr</p>
                  <p className="text-gray-500 text-sm">Réponse sous 24h</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="flex-shrink-0 h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#007BFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-medium text-gray-800">Adresse</h4>
                  <p className="text-gray-600 mt-1">123 Avenue de Lyon</p>
                  <p className="text-gray-500 text-sm">69000 Lyon, France</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-lg font-bold mb-4 text-gray-800">Suivez-nous</h3>
              <div className="flex space-x-4">
                {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                  <motion.a
                    key={social}
                    href={`#${social}`}
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="h-10 w-10 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] flex items-center justify-center text-white shadow-md"
                  >
                    <span className="sr-only">{social}</span>
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zm0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8z" />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="rounded-xl overflow-hidden h-80 shadow-lg">
            {/* Ici, on simulerait une carte Google Maps */}
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="text-gray-600 font-medium">Carte interactive - JOE VTC à Lyon</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-20 bg-gradient-to-r from-[#0c2340] to-[#081628] rounded-xl p-8 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
            <div className="text-white">
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="text-2xl font-bold mb-4"
              >
                Téléchargez notre application
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-gray-300 mb-6"
              >
                Disponible sur iOS et Android, notre application vous permet de réserver un VTC en quelques clics.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex flex-wrap gap-4"
              >
                <motion.a
                  href="#ios"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-3 bg-black text-white px-4 py-2 rounded-lg"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.318 7.773c-.34-.393-.94-.77-1.716-1.12-1.34-.606-2.977-.75-4.076-.745-1.076.004-3.457.198-4.88 1.483-.572.517-1.126 1.244-1.393 2.386-.325 1.386.096 3.04.69 4.115.506.916 1.215 1.898 2.182 2.247.898.323 1.554-.302 2.373-.302.778 0 1.3.302 2.196.302.896 0 1.516-.542 2.08-1.063.47-.435.87-.986 1.11-1.396.05-.086.083-.117.083-.2-.002-.037-.04-.124-.086-.172-.095-.098-.346-.177-.487-.246-.336-.164-.692-.36-.952-.645-.285-.313-.536-.845-.536-1.466 0-.62.234-1.063.518-1.355.188-.194.532-.437.91-.588-.506-1.025-1.115-2.015-2.016-2.235z"></path><path d="M14.576 3.473c-.436-.784-1.084-1.273-1.794-1.468-.7-.192-1.482-.115-2.334.318.18.506.406.96.673 1.346.286.408.618.766.998 1.044.382.28.816.47 1.29.544.46.072.945.032 1.496-.092-.024-.786-.126-1.213-.328-1.692z"></path>
                  </svg>
                  <div>
                    <div className="text-xs">Télécharger sur</div>
                    <div className="font-bold">App Store</div>
                  </div>
                </motion.a>
                <motion.a
                  href="#android"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-3 bg-black text-white px-4 py-2 rounded-lg"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="m3.694 3.438 1.275 2.212L4.78 5.97l-.807-1.4-.279-.533zm16.612 0-.269.512-.807 1.4-.191.33 1.275-2.242zm-8.306-.375c-4.663 0-8.437 3.773-8.437 8.437 0 4.663 3.773 8.437 8.437 8.437 4.663 0 8.437-3.773 8.437-8.437 0-4.663-3.773-8.437-8.437-8.437zm0 1.5a6.953 6.953 0 0 1 6.937 6.937 6.953 6.953 0 0 1-6.937 6.937 6.953 6.953 0 0 1-6.937-6.937 6.953 6.953 0 0 1 6.937-6.937z"></path>
                  </svg>
                  <div>
                    <div className="text-xs">Disponible sur</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </motion.a>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="flex justify-center"
            >
              <div className="relative w-[200px] md:w-[240px]">
                <div className="absolute -top-5 -left-5 h-16 w-16 rounded-full bg-gradient-to-br from-[#007BFF] to-[#40E0D0] blur-lg opacity-70"></div>
                <div className="absolute -bottom-3 -right-3 h-12 w-12 rounded-full bg-gradient-to-br from-[#40E0D0] to-[#007BFF] blur-lg opacity-70"></div>
                
                <div className="relative z-10 rounded-[30px] overflow-hidden border-8 border-black shadow-2xl">
                  <img
                    src="https://images.pexels.com/photos/3714251/pexels-photo-3714251.jpeg?auto=compress&cs=tinysrgb&w=300&h=600&dpr=1"
                    alt="JOE VTC App"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#007BFF]/20 to-transparent"></div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
