import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Code, Search, Bot, Upload, Camera, Send, ExternalLink } from 'lucide-react';

const JavaScriptProjects = () => {
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Hello! I\'m your AI assistant. How can I help you today?' }
  ]);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleSendMessage = () => {
    if (message.trim()) {
      setChatMessages([...chatMessages, 
        { role: 'user', content: message },
        { role: 'assistant', content: 'This is a demo response. In a real implementation, this would connect to an AI service.' }
      ]);
      setMessage('');
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFiles = (files: File[]) => {
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        setChatMessages(prev => [...prev, 
          { role: 'user', content: `Uploaded image: ${file.name}` },
          { role: 'assistant', content: 'I can see your image! In a real implementation, I would analyze it using AI vision capabilities.' }
        ]);
      }
    });
  };

  const projects = [
    {
      title: 'Pseudo Google',
      description: 'A Google-inspired search interface with modern design',
      link: 'https://google.com',
      icon: Search,
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      title: 'My Gemini',
      description: 'AI-powered chat interface with multimodal capabilities',
      component: 'gemini',
      icon: Bot,
      gradient: 'from-purple-500 to-pink-600'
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
            <Code size={60} className="text-yellow-400 mr-4" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              JavaScript Projects
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Interactive web applications and AI-powered interfaces built with modern JavaScript
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pseudo Google */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 shadow-2xl"
          >
            <div className="flex items-center mb-6">
              <Search size={32} className="text-blue-400 mr-3" />
              <h2 className="text-3xl font-bold text-white">Pseudo Google</h2>
            </div>
            <p className="text-gray-300 mb-8">
              A Google-inspired search interface featuring modern design principles, 
              responsive layout, and smooth animations.
            </p>
            <motion.a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
            >
              <ExternalLink size={20} className="mr-2" />
              Visit Site
            </motion.a>
          </motion.div>

          {/* My Gemini Chat Interface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 shadow-2xl"
          >
            <div className="flex items-center mb-6">
              <Bot size={32} className="text-purple-400 mr-3" />
              <h2 className="text-3xl font-bold text-white">My Gemini</h2>
            </div>

            {/* Chat Messages */}
            <div className="h-64 bg-gray-800/30 rounded-xl p-4 mb-4 overflow-y-auto border border-gray-700">
              {chatMessages.map((msg, index) => (
                <div key={index} className={`mb-4 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                  <div className={`inline-block p-3 rounded-lg max-w-xs ${
                    msg.role === 'user' 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' 
                      : 'bg-gray-700 text-gray-200'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              ))}
            </div>

            {/* File Upload Area */}
            <div
              className={`border-2 border-dashed rounded-xl p-4 mb-4 transition-all duration-300 ${
                dragOver ? 'border-purple-400 bg-purple-900/20' : 'border-gray-600 bg-gray-800/20'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="text-center text-gray-400">
                <Upload size={32} className="mx-auto mb-2" />
                <p>Drag & drop images here or click to upload</p>
              </div>
            </div>

            {/* Input Controls */}
            <div className="flex gap-2 mb-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="camera"
                className="hidden"
                onChange={(e) => e.target.files && handleFiles(Array.from(e.target.files))}
              />
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => fileInputRef.current?.click()}
                className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors"
              >
                <Upload size={20} />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => cameraInputRef.current?.click()}
                className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors"
              >
                <Camera size={20} />
              </motion.button>
            </div>

            {/* Message Input */}
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSendMessage}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all duration-300"
              >
                <Send size={20} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default JavaScriptProjects;