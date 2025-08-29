import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Send, Heart, Users } from 'lucide-react';

const Conclusion = () => {
  const [formData, setFormData] = useState({
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    alert('Thank you for your feedback! (This is a demo)');
    setFormData({ email: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const mentors = [
  { name: 'Vimal Daga', role: 'Technical Expert & Guide' },
  { name: 'Preeti chandak', role: 'Non-Technical Guide' },
  { name: 'Jibbran Ali', role: 'Technical Mentor & Guide' },
  { name: 'Dilip jarwal', role: 'Technical Mentor' }
  ];

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 pt-20 pb-12">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <Award size={60} className="text-yellow-400 mr-4" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Conclusion
            </h1>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-12"
        >
          {/* Conclusion Text */}
          <div className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6 text-center">Project Summary</h2>
            <p className="text-xl text-gray-300 leading-relaxed text-center max-w-3xl mx-auto">
              The intention of making these projects is to bring all the concepts together and execute them in a practical form. 
              This comprehensive portfolio showcases the diverse skills and technologies learned during my summer internship at LinuxWorld.
            </p>
          </div>

          {/* Mentors Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 shadow-2xl"
          >
            <div className="flex items-center justify-center mb-8">
              <Heart size={32} className="text-red-400 mr-3" />
              <h2 className="text-3xl font-bold text-white">Special Thanks</h2>
            </div>
            <p className="text-gray-300 text-center mb-8">
              A heartfelt thank you to my amazing mentors who provided invaluable guidance and support throughout this journey.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {mentors.map((mentor, index) => (
                <motion.div
                  key={mentor.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  className="p-6 bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-xl border border-gray-700 text-center"
                >
                  <div className="flex items-center justify-center mb-3">
                    <Users size={24} className="text-purple-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{mentor.name}</h3>
                  <p className="text-purple-300">{mentor.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Feedback Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 shadow-2xl"
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Your Feedback</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Subject</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  placeholder="Feedback subject..."
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 font-medium">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Share your thoughts about this portfolio..."
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 resize-none h-32 transition-colors"
                />
              </div>
              
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={`w-full py-4 font-semibold text-lg rounded-xl transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover:shadow-purple-500/25'
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                    Sending...
                  </div>
                ) : (
                  <>
                    <Send size={20} className="inline mr-2" />
                    Submit Feedback
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Final Message */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-center p-8 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-2xl border border-gray-700"
          >
            <h3 className="text-2xl font-bold text-white mb-4">Thank You for Visiting!</h3>
            <p className="text-gray-300 text-lg">
              This portfolio represents my journey of growth, learning, and innovation during my summer internship at LinuxWorld. 
              I hope you found it insightful and inspiring.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Conclusion;