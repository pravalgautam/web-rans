import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Blog from './Blog';

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-charcoal-50 via-blue-50/30 to-charcoal-50 relative">
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      
      {/* Navbar */}
      <motion.div 
        className="sticky top-0 z-50 px-4 sm:px-6 lg:px-8 pt-4"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <motion.nav 
          className="bg-white/90 backdrop-blur-xl shadow-lg shadow-blue-500/5 rounded-full border border-blue-100/50 max-w-7xl mx-auto"
          whileHover={{ 
            boxShadow: "0 20px 25px -5px rgba(37, 99, 235, 0.1), 0 10px 10px -5px rgba(37, 99, 235, 0.04)",
            borderColor: "rgba(59, 130, 246, 0.3)"
          }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        >
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex-shrink-0 flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <motion.h1 
              className="text-2xl font-display font-normal tracking-wider bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600 bg-clip-text text-transparent cursor-pointer"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{
                backgroundSize: "200% 200%"
              }}
            >
              Ransol
            </motion.h1>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {['Home', 'About', 'Services', 'Contact'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-charcoal-700 hover:text-blue-600 px-3 py-2 text-sm font-medium relative"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  whileHover={{ y: -2 }}
                >
                  {item}
                  <motion.span
                    className="absolute bottom-0 left-1/2 h-0.5 bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400"
                    initial={{ width: 0, x: "-50%" }}
                    whileHover={{ width: "80%", x: "-50%" }}
                    transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-charcoal-700 hover:text-blue-600 hover:bg-charcoal-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              whileTap={{ scale: 0.95 }}
              animate={{ rotate: isMenuOpen ? 90 : 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg
                  className="block h-6 w-6 transition-transform duration-300"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              ) : (
                <svg
                  className="block h-6 w-6 transition-transform duration-300"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              )}
            </motion.button>
          </div>
          </div>
        </div>
      </motion.nav>
      </motion.div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="md:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white/80 border-t border-charcoal-200 rounded-b-full">
              {['Home', 'About', 'Services', 'Contact'].map((item, index) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-charcoal-700 hover:text-blue-600 block px-3 py-2 text-base font-medium"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                  whileHover={{ x: 8 }}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content - Hero Section */}
      <div className="relative flex items-center justify-center min-h-[calc(100vh-80px)] px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        {/* Enhanced Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-300/30 to-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1]
            }}
            style={{ willChange: "transform" }}
          />
          <motion.div
            className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, -20, 0],
              y: [0, 20, 0],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1],
              delay: 2
            }}
            style={{ willChange: "transform" }}
          />
          <motion.div
            className="absolute -bottom-8 left-1/2 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-blue-400/20 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, 20, 0],
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1],
              delay: 4
            }}
            style={{ willChange: "transform" }}
          />
          
          {/* Additional subtle glow effects */}
          <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-blue-400/10 rounded-full filter blur-2xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full filter blur-2xl"></div>
        </div>

        <motion.div 
          className="relative max-w-5xl mx-auto z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {/* Text Content */}
          <div className="text-center space-y-10">
            {/* Main Heading */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-charcoal-900 leading-[1.1] tracking-tight">
                Strategic{' '}
                <motion.span 
                  className="relative inline-block"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  <motion.span 
                    className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-blue-600"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                    style={{
                      backgroundSize: "200% 200%"
                    }}
                  >
                    Connectivity
                  </motion.span>
                  <span className="absolute -bottom-3 left-0 right-0 h-1.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50 rounded-full"></span>
                  <motion.span 
                    className="absolute -bottom-2 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400 rounded-full"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: [0.4, 0, 0.6, 1] }}
                  />
                </motion.span>
                <br />
                <motion.span 
                  className="bg-gradient-to-r from-charcoal-900 via-charcoal-800 to-charcoal-900 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  Solutions That Drive
                </motion.span>
                <br />
                <motion.span 
                  className="bg-gradient-to-r from-charcoal-900 via-charcoal-800 to-charcoal-900 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                >
                  Growth
                </motion.span>
              </h2>
            </motion.div>

            {/* Subtitle */}
            <motion.p 
              className="text-xl sm:text-2xl md:text-3xl font-medium text-charcoal-700 max-w-3xl mx-auto leading-relaxed tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              Transform your enterprise with cutting-edge network infrastructure and digital solutions.
            </motion.p>

            {/* Description */}
            <motion.p 
              className="text-lg sm:text-xl md:text-2xl text-charcoal-600 max-w-2xl mx-auto leading-relaxed font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              We architect scalable communication networks that accelerate business growth, enhance operational efficiency, and future-proof your digital ecosystem.
            </motion.p>

            {/* Contact Buttons */}
            <motion.div 
              className="flex flex-col items-center gap-4 pt-8 pb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <p className="text-charcoal-600 text-sm sm:text-base mb-2 font-medium">Reach out to us</p>
              <div className="flex justify-center items-center gap-4 sm:gap-6">
                {/* Email Button */}
                <motion.a
                  href="mailto:info@ransol.com"
                  className="flex items-center gap-2 px-4 sm:px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-blue-100 hover:border-blue-300 text-charcoal-700 hover:text-blue-600 transition-all duration-300 group"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-sm sm:text-base font-medium">Email</span>
                </motion.a>

                {/* WhatsApp Button */}
                <motion.a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 sm:px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-green-100 hover:border-green-300 text-charcoal-700 hover:text-green-600 transition-all duration-300 group"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span className="text-sm sm:text-base font-medium">WhatsApp</span>
                </motion.a>

                {/* Call Button */}
                <motion.a
                  href="tel:+1234567890"
                  className="flex items-center gap-2 px-4 sm:px-6 py-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg border border-blue-100 hover:border-blue-300 text-charcoal-700 hover:text-blue-600 transition-all duration-300 group"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="text-sm sm:text-base font-medium">Call</span>
                </motion.a>
              </div>
            </motion.div>

            {/* Enhanced Decorative Elements */}
            <motion.div 
              className="flex justify-center items-center gap-6 pt-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="h-px w-20 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"></div>
              <div className="relative">
                <motion.div 
                  className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg shadow-blue-500/50"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: [0.4, 0, 0.6, 1] }}
                />
                <motion.div 
                  className="absolute inset-0 w-3 h-3 rounded-full bg-blue-400"
                  animate={{ scale: [1, 2, 2], opacity: [0.75, 0, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: [0.4, 0, 0.6, 1] }}
                />
              </div>
              <div className="h-px w-20 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent"></div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Services Section */}
      <section id="services" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-charcoal-50 via-blue-50/30 to-charcoal-50 overflow-hidden">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-300/30 to-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1]
            }}
            style={{ willChange: "transform" }}
          />
          <motion.div
            className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, -20, 0],
              y: [0, 20, 0],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1],
              delay: 2
            }}
            style={{ willChange: "transform" }}
          />
          <motion.div
            className="absolute -bottom-8 left-1/2 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-blue-400/20 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, 20, 0],
              y: [0, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1],
              delay: 4
            }}
            style={{ willChange: "transform" }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto z-10">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal-900 mb-4">
              We Provide Services Like
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* Cellular DAS Card */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=600&fit=crop&q=80" 
                  alt="Cellular DAS - Smartphone with network signal"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Gradient overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 via-transparent to-transparent"></div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-charcoal-900 mb-1">Cellular DAS</h3>
                <p className="text-charcoal-600 text-sm">(2G, 3G, 4G, 5G)</p>
              </div>
            </motion.div>

            {/* Public Safety DAS Card */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=600&fit=crop&q=80" 
                  alt="Public Safety DAS - Emergency communication equipment"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Gradient overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/20 via-transparent to-transparent"></div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-charcoal-900 mb-1">Public Safety DAS</h3>
                <p className="text-charcoal-600 text-sm">(Tetra, VHF/UHF)</p>
              </div>
            </motion.div>

            {/* WiFi Card */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&h=600&fit=crop&q=80" 
                  alt="WiFi - Wireless network router and connectivity"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                {/* Gradient overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 via-transparent to-transparent"></div>
              </div>
              <div className="p-4">
                <h3 className="text-xl font-bold text-charcoal-900 mb-1">WiFi</h3>
                <p className="text-charcoal-600 text-sm">(Public, Private & Telcos)</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Methodology Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal-900 mb-4">
              Our <span className="text-blue-600">Methodology</span> for delivering exceptional results.
            </h2>
            <p className="text-lg sm:text-xl text-charcoal-700 max-w-3xl mx-auto leading-relaxed">
              We structure packages that include all or part of the tasks from Consulting to Final Deployment.
            </p>
          </motion.div>

          {/* Methodology Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {/* Card 1: Need Assessment & Benchmarking */}
            <motion.div
              className="bg-white rounded-lg shadow-lg p-6 relative border border-charcoal-100 hover:shadow-xl transition-all duration-300 hover:border-blue-200"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              {/* Number Circle */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg z-10">
                <span className="text-white font-bold text-lg">1</span>
              </div>
              
              <h3 className="text-xl font-bold text-blue-600 mb-3 mt-2">Need Assessment & Benchmarking</h3>
              <p className="text-charcoal-700 leading-relaxed mb-4">
                Determining the estimated size and cost of your project based on targeted benchmarks.
              </p>
              
              {/* Abstract Illustration */}
              <div className="mt-6 h-32 flex items-end justify-center">
                <svg className="w-full h-full" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet">
                  <rect x="20" y="80" width="30" height="30" fill="#3b82f6" rx="4"/>
                  <rect x="60" y="60" width="30" height="50" fill="#10b981" rx="4"/>
                  <rect x="100" y="40" width="30" height="70" fill="#3b82f6" rx="4"/>
                  <rect x="140" y="50" width="30" height="60" fill="#10b981" rx="4"/>
                  <line x1="20" y1="80" x2="170" y2="50" stroke="#e5e7eb" strokeWidth="2" strokeDasharray="4 4"/>
                </svg>
              </div>
            </motion.div>

            {/* Card 2: Detailed Design */}
            <motion.div
              className="bg-white rounded-lg shadow-lg p-6 relative border border-charcoal-100 hover:shadow-xl transition-all duration-300 hover:border-blue-200"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              {/* Number Circle */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg z-10">
                <span className="text-white font-bold text-lg">2</span>
              </div>
              
              <h3 className="text-xl font-bold text-charcoal-900 mb-3 mt-2">Detailed Design</h3>
              <p className="text-charcoal-700 leading-relaxed mb-4">
                Planning the project in thorough detail to ensure timely delivery and manage risk.
              </p>
              
              {/* Abstract Illustration - Blueprint */}
              <div className="mt-6 h-32 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet">
                  <rect x="30" y="30" width="140" height="80" fill="none" stroke="#60a5fa" strokeWidth="2" rx="4"/>
                  <line x1="30" y1="50" x2="170" y2="50" stroke="#60a5fa" strokeWidth="1.5"/>
                  <line x1="30" y1="70" x2="170" y2="70" stroke="#60a5fa" strokeWidth="1.5"/>
                  <line x1="30" y1="90" x2="170" y2="90" stroke="#60a5fa" strokeWidth="1.5"/>
                  <rect x="50" y="40" width="40" height="25" fill="#f97316" opacity="0.3"/>
                  <circle cx="120" cy="65" r="8" fill="#60a5fa" opacity="0.5"/>
                </svg>
              </div>
            </motion.div>

            {/* Card 3: Project Management, Installation & Commissioning */}
            <motion.div
              className="bg-white rounded-lg shadow-lg p-6 relative border border-charcoal-100 hover:shadow-xl transition-all duration-300 hover:border-blue-200"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              {/* Number Circle */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg z-10">
                <span className="text-white font-bold text-lg">3</span>
              </div>
              
              <h3 className="text-xl font-bold text-charcoal-900 mb-3 mt-2">Project Management, Installation & Commissioning</h3>
              <p className="text-charcoal-700 leading-relaxed mb-4">
                Seamless implementation of plan and ensure project stays on track.
              </p>
              
              {/* Abstract Illustration - Construction/Execution */}
              <div className="mt-6 h-32 flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet">
                  <rect x="40" y="60" width="40" height="40" fill="#3b82f6" opacity="0.3" rx="2"/>
                  <rect x="50" y="50" width="20" height="20" fill="#3b82f6" rx="2"/>
                  <rect x="90" y="70" width="40" height="30" fill="#10b981" opacity="0.3" rx="2"/>
                  <rect x="100" y="60" width="20" height="20" fill="#10b981" rx="2"/>
                  <rect x="140" y="80" width="40" height="20" fill="#f59e0b" opacity="0.3" rx="2"/>
                  <rect x="150" y="70" width="20" height="20" fill="#f59e0b" rx="2"/>
                  <line x1="60" y1="50" x2="110" y2="60" stroke="#60a5fa" strokeWidth="2"/>
                  <line x1="110" y1="60" x2="160" y2="70" stroke="#60a5fa" strokeWidth="2"/>
                </svg>
              </div>
            </motion.div>

            {/* Card 4: Support */}
            <motion.div
              className="bg-white rounded-lg shadow-lg p-6 relative border border-charcoal-100 hover:shadow-xl transition-all duration-300 hover:border-blue-200"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              {/* Number Circle */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg z-10">
                <span className="text-white font-bold text-lg">4</span>
              </div>
              
              <h3 className="text-xl font-bold text-charcoal-900 mb-3 mt-2">Support</h3>
              <p className="text-charcoal-700 leading-relaxed mb-4">
                Ensure long term returns by providing world-class support.
              </p>
              
              {/* Abstract Illustration - Bar Chart */}
              <div className="mt-6 h-32 flex items-end justify-center">
                <svg className="w-full h-full" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet">
                  <rect x="30" y="80" width="25" height="30" fill="#10b981" rx="4"/>
                  <rect x="65" y="60" width="25" height="50" fill="#f59e0b" rx="4"/>
                  <rect x="100" y="40" width="25" height="70" fill="#10b981" rx="4"/>
                  <rect x="135" y="50" width="25" height="60" fill="#ef4444" rx="4"/>
                </svg>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="about" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-charcoal-50 via-blue-50/30 to-charcoal-50 overflow-hidden">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-green-300/20 to-green-500/10 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, -30, 0],
              y: [0, 50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1]
            }}
            style={{ willChange: "transform" }}
          />
        </div>

        {/* Building Icon - Bottom Left */}
        <div className="absolute bottom-10 left-10 opacity-10 pointer-events-none">
          <svg className="w-32 h-32 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
            <path d="M12 22c-1.67-1.25-3-3.5-3-6V9h6v7c0 2.5-1.33 4.75-3 6z"/>
          </svg>
        </div>

        <div className="relative max-w-6xl mx-auto z-10">
          {/* Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h3 className="text-sm sm:text-base font-semibold text-green-500 mb-4 tracking-wider uppercase">
              Why Us?
            </h3>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal-900 mb-6">
              Future Proof Your Network Investment
            </h2>
            <p className="text-lg sm:text-xl text-charcoal-700 max-w-3xl mx-auto leading-relaxed">
              At RANSOL, we help you achieve a technological edge with cutting-edge network solutions that adapt, scale, and evolve with your business needs.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="space-y-8">
            {/* Agile */}
            <motion.div
              className="flex gap-6 items-start"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-charcoal-900 mb-2">Agile</h4>
                <p className="text-charcoal-700 leading-relaxed">
                  Rapid deployment and flexible solutions that adapt to your changing business requirements. We move fast without compromising quality, ensuring your network infrastructure keeps pace with innovation.
                </p>
              </div>
            </motion.div>

            {/* Affordable */}
            <motion.div
              className="flex gap-6 items-start"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-yellow-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-charcoal-900 mb-2">Affordable</h4>
                <p className="text-charcoal-700 leading-relaxed">
                  Cost-effective solutions that deliver maximum value. We optimize your network investment with smart design choices and efficient implementation, ensuring you get enterprise-grade performance without enterprise-grade costs.
                </p>
              </div>
            </motion.div>

            {/* Accountability */}
            <motion.div
              className="flex gap-6 items-start"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-charcoal-900 mb-2">Accountability</h4>
                <p className="text-charcoal-700 leading-relaxed">
                  Transparent communication and reliable project delivery. We take full ownership of our work, providing clear timelines, regular updates, and dedicated support throughout every phase of your project.
                </p>
              </div>
            </motion.div>

            {/* Scalable */}
            <motion.div
              className="flex gap-6 items-start"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-charcoal-900 mb-2">Scalable</h4>
                <p className="text-charcoal-700 leading-relaxed">
                  Built to grow with your business. Our network solutions are designed with scalability at their core, allowing seamless expansion as your organization evolves and your connectivity needs increase.
                </p>
              </div>
            </motion.div>

            {/* Future Proof */}
            <motion.div
              className="flex gap-6 items-start"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-charcoal-900 mb-2">Future Proof</h4>
                <p className="text-charcoal-700 leading-relaxed">
                  Anticipating tomorrow's technology today. We design networks that not only meet current standards but are ready for emerging technologies, ensuring your infrastructure remains relevant and competitive for years to come.
                </p>
              </div>
            </motion.div>

            {/* Broad Expertise */}
            <motion.div
              className="flex gap-6 items-start"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-cyan-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-charcoal-900 mb-2">Broad Expertise</h4>
                <p className="text-charcoal-700 leading-relaxed">
                  Comprehensive knowledge across all network technologies. From cellular DAS to WiFi and public safety systems, our team brings deep expertise in every aspect of modern connectivity solutions.
                </p>
              </div>
            </motion.div>

            {/* Quality & Reliability */}
            <motion.div
              className="flex gap-6 items-start"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center">
                <svg className="w-7 h-7 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-xl font-bold text-charcoal-900 mb-2">Quality & Reliability</h4>
                <p className="text-charcoal-700 leading-relaxed">
                  Uncompromising standards in every project. We use only the highest quality components and follow industry best practices, delivering networks that perform consistently and reliably under all conditions.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries We Serve Section */}
      <section id="industries" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-charcoal-50 via-blue-50/30 to-charcoal-50 overflow-hidden">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
        
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-blue-300/30 to-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, 30, 0],
              y: [0, -50, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1]
            }}
            style={{ willChange: "transform" }}
          />
          <motion.div
            className="absolute top-40 right-10 w-96 h-96 bg-gradient-to-br from-blue-400/30 to-blue-600/20 rounded-full mix-blend-multiply filter blur-3xl"
            animate={{
              x: [0, -20, 0],
              y: [0, 20, 0],
              scale: [1, 0.9, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: [0.4, 0, 0.6, 1],
              delay: 2
            }}
            style={{ willChange: "transform" }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto z-10">
          {/* Header */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-lg sm:text-xl text-charcoal-700 max-w-3xl mx-auto leading-relaxed">
              Delivering tailored network solutions across diverse sectors to power connectivity and drive innovation.
            </p>
          </motion.div>

          {/* Industries Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Healthcare */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-2">Healthcare</h3>
              <p className="text-charcoal-600 leading-relaxed">
                Reliable connectivity for hospitals, clinics, and medical facilities ensuring critical communications and patient care systems.
              </p>
            </motion.div>

            {/* Education */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-2">Education</h3>
              <p className="text-charcoal-600 leading-relaxed">
                Campus-wide network solutions for schools and universities supporting digital learning and administrative operations.
              </p>
            </motion.div>

            {/* Corporate */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-lg bg-indigo-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-2">Corporate</h3>
              <p className="text-charcoal-600 leading-relaxed">
                Enterprise-grade networks for office buildings and corporate campuses enabling seamless business operations.
              </p>
            </motion.div>

            {/* Hospitality */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-2">Hospitality</h3>
              <p className="text-charcoal-600 leading-relaxed">
                High-speed connectivity for hotels, resorts, and venues enhancing guest experience and operational efficiency.
              </p>
            </motion.div>

            {/* Retail */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-2">Retail</h3>
              <p className="text-charcoal-600 leading-relaxed">
                Robust network infrastructure for retail stores and shopping centers supporting POS systems and customer WiFi.
              </p>
            </motion.div>

            {/* Manufacturing */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-2">Manufacturing</h3>
              <p className="text-charcoal-600 leading-relaxed">
                Industrial-grade connectivity for factories and warehouses powering IoT devices and automation systems.
              </p>
            </motion.div>

            {/* Transportation */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-lg bg-cyan-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-2">Transportation</h3>
              <p className="text-charcoal-600 leading-relaxed">
                Connectivity solutions for airports, train stations, and transit hubs keeping passengers and operations connected.
              </p>
            </motion.div>

            {/* Government */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-2">Government</h3>
              <p className="text-charcoal-600 leading-relaxed">
                Secure and reliable network infrastructure for government facilities and public safety organizations.
              </p>
            </motion.div>

            {/* Real Estate */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-lg bg-pink-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-2">Real Estate</h3>
              <p className="text-charcoal-600 leading-relaxed">
                Smart building connectivity for residential and commercial properties enhancing tenant experience and property value.
              </p>
            </motion.div>

            {/* Sports & Entertainment */}
            <motion.div
              className="bg-white/90 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-blue-100/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1.0, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-charcoal-900 mb-2">Sports & Entertainment</h3>
              <p className="text-charcoal-600 leading-relaxed">
                High-capacity networks for stadiums, arenas, and event venues supporting thousands of concurrent connections.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <Blog />

      {/* Footer Section */}
      <footer id="contact" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-charcoal-900 via-charcoal-800 to-charcoal-900 overflow-hidden">
        {/* Dotted Pattern Overlay */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>

        <div className="relative max-w-6xl mx-auto z-10">
          {/* Cool Message */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Let's Build the Future of Connectivity Together
            </h2>
            <p className="text-lg sm:text-xl text-charcoal-300 max-w-2xl mx-auto leading-relaxed">
              Ready to transform your network infrastructure? Get in touch with our team and discover how we can help you achieve seamless connectivity.
            </p>
          </motion.div>

          {/* Contact Cards */}
          <div className="space-y-4 max-w-2xl mx-auto">
            {/* Call Card */}
            <motion.a
              href="tel:+919876543210"
              className="block bg-charcoal-800/80 backdrop-blur-sm rounded-lg p-6 border border-charcoal-700/50 hover:border-blue-500/50 transition-all duration-300 group"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ x: 5 }}
            >
              <div className="flex items-center gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-charcoal-700/50 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors duration-300">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-charcoal-300 text-sm sm:text-base mb-1">Give us a call</p>
                  <p className="text-white text-lg sm:text-xl font-semibold">+91 98765 43210</p>
                </div>
              </div>
            </motion.a>

            {/* Email Card */}
            <motion.a
              href="mailto:support@ransols.com"
              className="block bg-charcoal-800/80 backdrop-blur-sm rounded-lg p-6 border border-charcoal-700/50 hover:border-blue-500/50 transition-all duration-300 group"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              whileHover={{ x: 5 }}
            >
              <div className="flex items-center gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-charcoal-700/50 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors duration-300">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-charcoal-300 text-sm sm:text-base mb-1">Email</p>
                  <p className="text-white text-lg sm:text-xl font-semibold">support@ransols.com</p>
                </div>
              </div>
            </motion.a>

            {/* Office Address Card */}
            <motion.div
              className="block bg-charcoal-800/80 backdrop-blur-sm rounded-lg p-6 border border-charcoal-700/50"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-charcoal-700/50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-charcoal-300 text-sm sm:text-base mb-2">Office Address</p>
                  <div className="text-white text-base sm:text-lg font-medium leading-relaxed">
                    <p>1st Floor, #1215,</p>
                    <p>Building Name - Star Blue</p>
                    <p>22nd Cross, Sector 3, H.S.R. Layout,</p>
                    <p>Bangalore - 560102</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer Bottom */}
          <motion.div
            className="mt-16 pt-8 border-t border-charcoal-700/50 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-charcoal-400 text-sm">
              © {new Date().getFullYear()} RANSOL. All rights reserved. | Connecting the future, one network at a time.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
