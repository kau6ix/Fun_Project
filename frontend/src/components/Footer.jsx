import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative py-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Decorative top border */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="w-full h-1 mb-8 mx-auto rounded-full"
          style={{
            background: 'linear-gradient(90deg, transparent 0%, #FFD2C8 50%, transparent 100%)',
          }}
        />

        {/* Main message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p
            className="text-3xl md:text-4xl font-bold mb-6"
            style={{
              fontFamily: 'Dancing Script, cursive',
              background: 'linear-gradient(135deg, #FF1493 0%, #FFD700 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            For the one who outshines the universe ✨
          </p>
        </motion.div>

        {/* Baby elephant */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, type: 'spring' }}
          className="text-6xl mb-6"
        >
          <motion.span
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="inline-block"
          >
            🐘
          </motion.span>
        </motion.div>

        {/* Credit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-2"
        >
          <p
            className="text-lg text-gray-700 font-medium"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Built with
          </p>
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          >
            <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
          </motion.div>
          <p
            className="text-lg text-gray-700 font-medium"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            by
          </p>
          <p
            className="text-lg font-bold"
            style={{
              fontFamily: 'Poppins, sans-serif',
              background: 'linear-gradient(135deg, #FF1493 0%, #FFD700 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Kaushik
          </p>
        </motion.div>

        {/* Floating sparkles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              <Sparkles className="w-4 h-4 text-pink-400" />
            </motion.div>
          ))}
        </div>

        {/* Bottom message */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-8 text-sm text-gray-600"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          Happy 24th Birthday, Arundhutee! 🎂🎉💖
        </motion.p>
      </div>
    </footer>
  );
};

export default Footer;