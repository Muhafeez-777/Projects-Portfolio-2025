import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cloud, Code, Brain, Terminal, MessageSquare } from 'lucide-react';

const Projects = () => {
  const projectCategories = [
    {
      title: 'AWS Projects',
      path: '/projects/aws',
      icon: Cloud,
      description: 'Cloud computing and EC2 instance management',
      gradient: 'from-orange-400 to-red-500',
      hoverGradient: 'from-orange-500 to-red-600'
    },
    {
      title: 'JavaScript Projects',
      path: '/projects/javascript',
      icon: Code,
      description: 'Interactive web applications and AI interfaces',
      gradient: 'from-yellow-400 to-orange-500',
      hoverGradient: 'from-yellow-500 to-orange-600'
    },
    {
      title: 'Machine Learning Models',
      path: '/projects/ml',
      icon: Brain,
      description: 'AI models and deep learning implementations',
      gradient: 'from-purple-400 to-pink-500',
      hoverGradient: 'from-purple-500 to-pink-600'
    },
    {
      title: 'SSH',
      path: '/projects/ssh',
      icon: Terminal,
      description: 'Remote system access and menu-based interfaces',
      gradient: 'from-green-400 to-blue-500',
      hoverGradient: 'from-green-500 to-blue-600'
    },
    {
      title: 'Connect',
      path: '/projects/connect',
      icon: MessageSquare,
      description: 'Communication platforms and messaging systems',
      gradient: 'from-cyan-400 to-purple-500',
      hoverGradient: 'from-cyan-500 to-purple-600'
    }
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 pt-20 pb-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            My Projects
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore the various categories of projects I've worked on during my summer internship
          </p>
        </motion.div>

        {/* Project Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <Link to={category.path}>
                  <motion.div
                    whileHover={{ 
                      scale: 1.05,
                      rotateY: 5,
                      boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="relative group h-80 rounded-2xl overflow-hidden cursor-pointer"
                  >
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-300`} />
                    
                    {/* Hover Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.hoverGradient} opacity-0 group-hover:opacity-80 transition-opacity duration-300`} />
                    
                    {/* Content */}
                    <div className="relative z-10 p-8 h-full flex flex-col justify-between text-white">
                      <div>
                        <IconComponent size={48} className="mb-4 group-hover:animate-bounce" />
                        <h3 className="text-2xl font-bold mb-3">
                          {category.title}
                        </h3>
                        <p className="text-white/90 leading-relaxed">
                          {category.description}
                        </p>
                      </div>
                      
                      <motion.div
                        className="flex items-center text-white font-semibold"
                        whileHover={{ x: 5 }}
                      >
                        <span>Explore →</span>
                      </motion.div>
                    </div>

                    {/* Animated Border */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Projects;