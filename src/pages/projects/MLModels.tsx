import React from 'react';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, BarChart3, Network } from 'lucide-react';

const MLModels = () => {
  const models = [
    {
      title: 'Linear Regression Model',
      description: 'Predicts continuous values using linear relationships between variables',
      icon: TrendingUp,
      gradient: 'from-blue-500 to-cyan-500',
      features: ['Supervised Learning', 'Continuous Output', 'Simple Implementation', 'Interpretable Results']
    },
    {
      title: 'Logistic Regression Model',
      description: 'Binary and multiclass classification using logistic function',
      icon: BarChart3,
      gradient: 'from-green-500 to-emerald-500',
      features: ['Classification', 'Probability Output', 'Binary & Multiclass', 'Feature Importance']
    },
    {
      title: 'Deep Learning Model',
      description: 'Neural networks for complex pattern recognition and learning',
      icon: Network,
      gradient: 'from-purple-500 to-pink-500',
      features: ['Neural Networks', 'Complex Patterns', 'Multiple Layers', 'High Accuracy']
    }
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 pt-20 pb-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <Brain size={60} className="text-purple-400 mr-4" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              Machine Learning Models
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            AI models and deep learning implementations for pattern recognition and predictive analytics
          </p>
        </motion.div>

        {/* Models Grid */}
        <div className="space-y-8">
          {models.map((model, index) => {
            const IconComponent = model.icon;
            return (
              <motion.div
                key={model.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 shadow-2xl"
              >
                <div className="flex flex-col lg:flex-row items-start gap-8">
                  {/* Icon and Title */}
                  <div className="flex-shrink-0">
                    <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${model.gradient} flex items-center justify-center mb-4`}>
                      <IconComponent size={48} className="text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-white mb-4">{model.title}</h2>
                    <p className="text-gray-300 text-lg mb-6 leading-relaxed">
                      {model.description}
                    </p>

                    {/* Features */}
                    <div className="grid md:grid-cols-2 gap-4">
                      {model.features.map((feature, featureIndex) => (
                        <motion.div
                          key={feature}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: (index * 0.2) + (featureIndex * 0.1) }}
                          className="flex items-center p-3 bg-gray-800/30 rounded-lg border border-gray-700"
                        >
                          <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${model.gradient} mr-3`}></div>
                          <span className="text-gray-200">{feature}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Demo Button */}
                  <div className="flex-shrink-0">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-8 py-4 bg-gradient-to-r ${model.gradient} text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300`}
                    >
                      Try Demo
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Model Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 shadow-2xl"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Model Performance Comparison</h2>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="pb-4 text-gray-300 font-semibold">Model</th>
                  <th className="pb-4 text-gray-300 font-semibold">Accuracy</th>
                  <th className="pb-4 text-gray-300 font-semibold">Training Time</th>
                  <th className="pb-4 text-gray-300 font-semibold">Complexity</th>
                  <th className="pb-4 text-gray-300 font-semibold">Use Case</th>
                </tr>
              </thead>
              <tbody className="text-gray-200">
                <tr className="border-b border-gray-800">
                  <td className="py-4 font-medium">Linear Regression</td>
                  <td className="py-4">85%</td>
                  <td className="py-4">Fast</td>
                  <td className="py-4">Low</td>
                  <td className="py-4">Simple predictions</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 font-medium">Logistic Regression</td>
                  <td className="py-4">88%</td>
                  <td className="py-4">Fast</td>
                  <td className="py-4">Medium</td>
                  <td className="py-4">Classification tasks</td>
                </tr>
                <tr>
                  <td className="py-4 font-medium">Deep Learning</td>
                  <td className="py-4">94%</td>
                  <td className="py-4">Slow</td>
                  <td className="py-4">High</td>
                  <td className="py-4">Complex patterns</td>
                </tr>
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default MLModels;