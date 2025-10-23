import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import Lottie from 'react-lottie-player';
import { Sparkles } from 'lucide-react';

const WelcomeSplash = ({ onStart }) => {
  useEffect(() => {
    // Balloon float animation
    const balloons = document.querySelectorAll('.balloon');
    balloons.forEach((balloon, index) => {
      setTimeout(() => {
        balloon.style.animation = `float ${3 + index}s ease-in-out infinite`;
      }, index * 500);
    });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FFC6E3 0%, #FFD2C8 50%, #D9C7FF 100%)',
      }}
    >
      {/* Floating balloons */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="balloon absolute text-6xl"
            style={{
              left: `${Math.random() * 90}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            🎈
          </div>
        ))}
      </div>

      {/* Fairy lights effect */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: 'radial-gradient(circle, #fff 0%, transparent 70%)',
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 1, delay: 0.3 }}
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-white"
            style={{ 
              fontFamily: 'Dancing Script, cursive',
              textShadow: '0 0 20px rgba(255,255,255,0.5), 0 0 40px rgba(255,182,193,0.3)',
            }}
          >
            🎂 It's Arundhutee's
            <br />
            24th Birthday!
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-2xl md:text-3xl mb-12 text-white font-medium"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Let's Celebrate! 🎉✨
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          whileHover={{ scale: 1.1, boxShadow: '0 0 30px rgba(255,255,255,0.5)' }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="px-12 py-5 text-2xl font-bold rounded-full transition-all duration-300"
          style={{
            background: 'linear-gradient(135deg, #fff 0%, #FFD2C8 100%)',
            color: '#FF1493',
            fontFamily: 'Poppins, sans-serif',
            boxShadow: '0 10px 40px rgba(255,105,180,0.4)',
          }}
        >
          Tap to Start Party 🎈
        </motion.button>

        {/* Shimmer effect */}
        <motion.div
          className="absolute -top-20 left-1/2 transform -translate-x-1/2"
          animate={{
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Sparkles className="w-32 h-32 text-white opacity-20" />
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-100px) translateX(20px);
          }
        }
      `}</style>
    </motion.div>
  );
};

export default WelcomeSplash;