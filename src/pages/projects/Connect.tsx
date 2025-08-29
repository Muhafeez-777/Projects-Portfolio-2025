import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageSquare, Send, Mail } from 'lucide-react';

const Connect = () => {
  const [activeTab, setActiveTab] = useState('call');
  const [formData, setFormData] = useState({
    sms: '',
    whatsapp: '',
    email: { subject: '', message: '', receiver: '' }
  });

  const handleInputChange = (field: string, value: string) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: { ...prev[parent as keyof typeof prev] as any, [child]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSend = (type: string) => {
    alert(`${type} sent successfully! (This is a demo)`);
    // Reset form
    if (type === 'SMS') {
      setFormData(prev => ({ ...prev, sms: '' }));
    } else if (type === 'WhatsApp') {
      setFormData(prev => ({ ...prev, whatsapp: '' }));
    } else if (type === 'Email') {
      setFormData(prev => ({ ...prev, email: { subject: '', message: '', receiver: '' } }));
    }
  };

  const handleCall = () => {
    alert('Initiating call... (This is a demo)');
  };

  const tabs = [
    { id: 'call', name: 'Call', icon: Phone, color: 'green' },
    { id: 'sms', name: 'SMS', icon: MessageSquare, color: 'blue' },
    { id: 'whatsapp', name: 'WhatsApp', icon: MessageSquare, color: 'green' },
    { id: 'email', name: 'Email', icon: Mail, color: 'purple' }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      green: { 
        bg: 'from-green-500 to-emerald-600', 
        text: 'text-green-400',
        border: 'border-green-500',
        hover: 'hover:border-green-400'
      },
      blue: { 
        bg: 'from-blue-500 to-cyan-600', 
        text: 'text-blue-400',
        border: 'border-blue-500',
        hover: 'hover:border-blue-400'
      },
      purple: { 
        bg: 'from-purple-500 to-pink-600', 
        text: 'text-purple-400',
        border: 'border-purple-500',
        hover: 'hover:border-purple-400'
      }
    };
    return colors[color as keyof typeof colors];
  };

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
            <MessageSquare size={60} className="text-cyan-400 mr-4" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Connect
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Communication platforms and messaging systems for seamless connectivity
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            const isActive = activeTab === tab.id;
            const colorClasses = getColorClasses(tab.color);
            
            return (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  isActive
                    ? `bg-gradient-to-r ${colorClasses.bg} text-white shadow-lg`
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <IconComponent size={20} className="mr-2" />
                {tab.name}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 shadow-2xl"
        >
          {activeTab === 'call' && (
            <div className="text-center">
              <div className="flex items-center justify-center mb-8">
                <Phone size={48} className="text-green-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-6">Make a Call</h2>
              <p className="text-gray-300 mb-8">Click the button below to initiate a call</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleCall}
                className="px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Phone size={24} className="inline mr-3" />
                Initial Call
              </motion.button>
            </div>
          )}

          {activeTab === 'sms' && (
            <div>
              <div className="flex items-center mb-6">
                <MessageSquare size={32} className="text-blue-400 mr-3" />
                <h2 className="text-3xl font-bold text-white">Send SMS</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Message</label>
                  <textarea
                    value={formData.sms}
                    onChange={(e) => handleInputChange('sms', e.target.value)}
                    placeholder="Type your SMS message..."
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none h-32"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSend('SMS')}
                  className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  <Send size={20} className="inline mr-2" />
                  Send SMS
                </motion.button>
              </div>
            </div>
          )}

          {activeTab === 'whatsapp' && (
            <div>
              <div className="flex items-center mb-6">
                <MessageSquare size={32} className="text-green-400 mr-3" />
                <h2 className="text-3xl font-bold text-white">Send WhatsApp</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Message</label>
                  <textarea
                    value={formData.whatsapp}
                    onChange={(e) => handleInputChange('whatsapp', e.target.value)}
                    placeholder="Type your WhatsApp message..."
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-green-500 resize-none h-32"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSend('WhatsApp')}
                  className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  <Send size={20} className="inline mr-2" />
                  Send WhatsApp
                </motion.button>
              </div>
            </div>
          )}

          {activeTab === 'email' && (
            <div>
              <div className="flex items-center mb-6">
                <Mail size={32} className="text-purple-400 mr-3" />
                <h2 className="text-3xl font-bold text-white">Send Email</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Receiver's Email</label>
                  <input
                    type="email"
                    value={formData.email.receiver}
                    onChange={(e) => handleInputChange('email.receiver', e.target.value)}
                    placeholder="recipient@example.com"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Subject</label>
                  <input
                    type="text"
                    value={formData.email.subject}
                    onChange={(e) => handleInputChange('email.subject', e.target.value)}
                    placeholder="Email subject..."
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">Message</label>
                  <textarea
                    value={formData.email.message}
                    onChange={(e) => handleInputChange('email.message', e.target.value)}
                    placeholder="Type your email message..."
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 resize-none h-32"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSend('Email')}
                  className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
                >
                  <Send size={20} className="inline mr-2" />
                  Send Email
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Connect;