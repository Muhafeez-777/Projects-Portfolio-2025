import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 z-0">
      {/* Starfield behind the arc */}
      {[...Array(24)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute rounded-full"
          style={{
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
            left: `${-40 - Math.random() * 80}px`,
            top: `${Math.random() * 100}%`,
            background: 'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.6) 40%, rgba(255,255,255,0.1) 70%, rgba(255,255,255,0) 100%)',
            opacity: 0.9,
          }}
          animate={{
            x: [0, 80 + Math.random() * 60, 160 + Math.random() * 60, 240 + Math.random() * 60, 320 + Math.random() * 60],
            y: [0, -6, 0, 6, 0],
            opacity: [0.2, 1, 0.8, 1, 0.2],
          }}
          transition={{
            duration: 8 + Math.random() * 8,
            repeat: Infinity,
            ease: 'linear',
            delay: Math.random() * 4,
          }}
        />
      ))}

      {/* Main animated arc */}
      <motion.div
        className="absolute left-0 top-0 h-full w-80 lg:w-96"
        style={{
          background: `linear-gradient(${180 + mousePosition.y * 60}deg, 
            hsl(${200 + mousePosition.x * 60}, 70%, 60%) 0%, 
            hsl(${260 + mousePosition.y * 40}, 80%, 65%) 25%, 
            hsl(${320 + mousePosition.x * 30}, 75%, 70%) 50%, 
            hsl(${160 + mousePosition.y * 50}, 85%, 60%) 75%, 
            hsl(${180 + mousePosition.x * 40}, 90%, 65%) 100%)`,
          clipPath: 'ellipse(60% 100% at 0% 50%)',
          filter: 'blur(1px)',
        }}
        animate={{
          background: [
            `linear-gradient(180deg, 
              hsl(200, 70%, 60%) 0%, 
              hsl(260, 80%, 65%) 25%, 
              hsl(320, 75%, 70%) 50%, 
              hsl(160, 85%, 60%) 75%, 
              hsl(180, 90%, 65%) 100%)`,
            `linear-gradient(220deg, 
              hsl(240, 75%, 65%) 0%, 
              hsl(300, 85%, 70%) 25%, 
              hsl(360, 80%, 75%) 50%, 
              hsl(120, 90%, 65%) 75%, 
              hsl(200, 95%, 70%) 100%)`,
            `linear-gradient(260deg, 
              hsl(280, 80%, 70%) 0%, 
              hsl(340, 90%, 75%) 25%, 
              hsl(40, 85%, 70%) 50%, 
              hsl(80, 95%, 65%) 75%, 
              hsl(140, 100%, 70%) 100%)`,
          ]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut'
        }}
      />

      {/* Glow effect */}
      <motion.div
        className="absolute left-0 top-0 h-full w-80 lg:w-96"
        style={{
          background: `radial-gradient(ellipse 300px 100% at 0% 50%, 
            hsla(${220 + mousePosition.x * 80}, 100%, 70%, 0.3) 0%, 
            hsla(${280 + mousePosition.y * 60}, 100%, 75%, 0.1) 50%, 
            transparent 100%)`,
          clipPath: 'ellipse(80% 100% at 0% 50%)',
        }}
        animate={{
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      />
    </div>
  );
};

export default AnimatedBackground;