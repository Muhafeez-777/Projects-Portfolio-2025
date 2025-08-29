import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './pages/Hero';
import Projects from './pages/Projects';
import AWSProjects from './pages/projects/AWSProjects';
import JavaScriptProjects from './pages/projects/JavaScriptProjects';
import MLModels from './pages/projects/MLModels';
import SSH from './pages/projects/SSH';
import Connect from './pages/projects/Connect';
import Conclusion from './pages/Conclusion';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-black text-white relative overflow-hidden">
        <AnimatedBackground />
        <div className="relative z-10">
          <Navbar />
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Routes>
              <Route path="/" element={<Hero />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/aws" element={<AWSProjects />} />
              <Route path="/projects/javascript" element={<JavaScriptProjects />} />
              <Route path="/projects/ml" element={<MLModels />} />
              <Route path="/projects/ssh" element={<SSH />} />
              <Route path="/projects/connect" element={<Connect />} />
              <Route path="/conclusion" element={<Conclusion />} />
            </Routes>
          </motion.main>
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;