import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = "This is my final portfolio of my summer internship 2025. This portfolio contains all the work I did in my summer internship @LinuxWorld in Jaipur, Rajasthan. A lot thanks to my humble Mentors Vimal Daga, Preeti chandak, Jibbran Ali, and Dilip jarwal for their extreme beneficial support. This was a great time in my life doing research and exploration.";

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.substring(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        duration: 0.8
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-6xl mx-auto text-center lg:text-left"
      >
        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-8 lg:mb-12"
        >
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
            Summer Internship
          </span>
          <br />
          <span className="bg-gradient-to-r from-green-400 via-cyan-500 to-blue-500 bg-clip-text text-transparent animate-pulse">
            Projects 2025
          </span>
        </motion.h1>

        {/* Info Grid */}
        <motion.div
          variants={itemVariants}
          className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-12"
        >
          {/* Right Side - Gradient Text */}
          <div className="order-2 lg:order-1 space-y-4">
            <motion.div
              className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Abdul Muhafeez
            </motion.div>
            <motion.div
              className="text-xl sm:text-2xl lg:text-3xl font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              Agentic AI
            </motion.div>
          </div>

          {/* Left Side - Plain White Text */}
          <div className="order-1 lg:order-2 space-y-4">
            <div className="text-xl sm:text-2xl lg:text-3xl font-medium text-white">
              LinuxWorld Informatics Pvt Ltd
            </div>
            <div className="text-lg sm:text-xl lg:text-2xl text-gray-300">
              Jaipur, Rajasthan
            </div>
          </div>
        </motion.div>

        {/* Typed Description */}
        <motion.div
          variants={itemVariants}
          className="max-w-4xl mx-auto lg:mx-0"
        >
          <div className="text-lg sm:text-xl lg:text-2xl leading-relaxed text-gray-300 font-light">
            {typedText}
            <span className="animate-pulse text-cyan-400">|</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          variants={itemVariants}
          className="mt-12"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 0 30px rgba(59, 130, 246, 0.5)"
            }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full text-lg shadow-lg hover:shadow-xl transition-all duration-300"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            View My Projects
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;