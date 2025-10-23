import React from 'react';
import { motion } from 'framer-motion';
import { Music, Pause, Play } from 'lucide-react';

const MusicController = ({ isPlaying, onToggle, progress }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="fixed top-6 right-6 z-50"
    >
      <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-white/30">
        {/* Title badge */}
        <div className="flex items-center gap-2 mb-3">
          <motion.div
            animate={{
              scale: isPlaying ? [1, 1.2, 1] : 1,
            }}
            transition={{
              duration: 0.6,
              repeat: isPlaying ? Infinity : 0,
            }}
          >
            <Music className="w-5 h-5 text-pink-600" />
          </motion.div>
          <p className="text-sm font-bold text-pink-600"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Birthday Melody
            <br />
            <span className="text-xs">Special Taylor's Version 💖</span>
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onToggle}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all"
            style={{
              background: 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)',
              boxShadow: '0 4px 15px rgba(255,182,193,0.4)',
            }}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white" />
            ) : (
              <Play className="w-5 h-5 text-white ml-1" />
            )}
          </motion.button>

          {/* Waveform visualization */}
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 bg-pink-400 rounded-full"
                animate={{
                  height: isPlaying ? [8, 20, 8] : 8,
                }}
                transition={{
                  duration: 0.6,
                  repeat: isPlaying ? Infinity : 0,
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 w-full h-1 bg-white/30 rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #FFD2C8 0%, #FFC6E3 100%)',
            }}
            initial={{ width: 0 }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default MusicController;