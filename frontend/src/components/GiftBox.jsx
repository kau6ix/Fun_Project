import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const GiftBox = () => {
  const [isOpened, setIsOpened] = useState(false);
  const [candlesLit, setCandlesLit] = useState(true);
  const [petals, setPetals] = useState([]);

  const openGift = () => {
    if (!isOpened) {
      setIsOpened(true);
      
      // Rose petal burst
      const colors = ['#FFD2C8', '#FFC6E3', '#FF69B4'];
      const petalBurst = () => {
        for (let i = 0; i < 50; i++) {
          setTimeout(() => {
            const id = Date.now() + i;
            setPetals((prev) => [
              ...prev,
              {
                id,
                x: Math.random() * 100,
                rotation: Math.random() * 360,
              },
            ]);
            setTimeout(() => {
              setPetals((prev) => prev.filter((petal) => petal.id !== id));
            }, 6000);
          }, i * 50);
        }
      };
      petalBurst();
    }
  };

  const blowCandles = () => {
    if (candlesLit) {
      setCandlesLit(false);
      
      // Smoke puffs effect
      confetti({
        particleCount: 30,
        startVelocity: 10,
        spread: 360,
        origin: { y: 0.5 },
        colors: ['#CCCCCC', '#FFFFFF'],
        gravity: 0.5,
        shapes: ['circle'],
      });

      // Crowd cheer confetti
      setTimeout(() => {
        confetti({
          particleCount: 200,
          spread: 100,
          origin: { y: 0.6 },
          colors: ['#FFD2C8', '#FFC6E3', '#D9C7FF', '#B8F1F1'],
        });
      }, 500);
    }
  };

  const lightCandles = () => {
    setCandlesLit(true);
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-5xl mx-auto w-full text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold mb-16"
          style={{
            fontFamily: 'Dancing Script, cursive',
            background: 'linear-gradient(135deg, #FF1493 0%, #FFD700 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Surprise Zone 🎁✨
        </motion.h2>

        {/* Floating petals */}
        {petals.map((petal) => (
          <motion.div
            key={petal.id}
            className="fixed text-4xl pointer-events-none z-50"
            initial={{ 
              x: `${petal.x}vw`, 
              y: -100, 
              rotate: petal.rotation,
              opacity: 1,
            }}
            animate={{
              y: '100vh',
              rotate: petal.rotation + 360,
              opacity: 0,
            }}
            transition={{
              duration: 6,
              ease: 'linear',
            }}
          >
            🌹
          </motion.div>
        ))}

        <div className="relative inline-block">
          {/* Gift box */}
          {!isOpened ? (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', duration: 1 }}
              whileHover={{ 
                scale: 1.05, 
                rotate: [0, -5, 5, -5, 0],
                transition: { duration: 0.5 },
              }}
              onClick={openGift}
              className="cursor-pointer"
            >
              <motion.div
                className="relative w-64 h-64 rounded-3xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)',
                  boxShadow: '0 20px 60px rgba(255,182,193,0.6)',
                }}
                animate={{
                  boxShadow: [
                    '0 20px 60px rgba(255,182,193,0.6)',
                    '0 20px 80px rgba(255,182,193,0.8)',
                    '0 20px 60px rgba(255,182,193,0.6)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <Gift className="w-32 h-32 text-white" />
                
                {/* Ribbon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full h-8" style={{ background: '#FF1493', opacity: 0.3 }} />
                  <div className="absolute w-8 h-full" style={{ background: '#FF1493', opacity: 0.3 }} />
                </div>

                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-3xl"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)',
                  }}
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              </motion.div>
              
              <p className="mt-6 text-xl font-bold text-pink-600"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                Tap to open 🎁
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ scale: 0, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', duration: 1 }}
              className="space-y-8"
            >
              {/* Birthday Cake */}
              <motion.div
                className="relative"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
              >
                <div className="text-center">
                  <div className="relative inline-block">
                    {/* Cake layers */}
                    <div className="space-y-2">
                      {/* Top layer */}
                      <motion.div
                        className="w-48 h-16 rounded-lg mx-auto"
                        style={{
                          background: 'linear-gradient(135deg, #FFB6C1 0%, #FFC0CB 100%)',
                          boxShadow: '0 4px 15px rgba(255,182,193,0.4)',
                        }}
                      />
                      {/* Middle layer */}
                      <motion.div
                        className="w-56 h-20 rounded-lg mx-auto"
                        style={{
                          background: 'linear-gradient(135deg, #FFD2C8 0%, #FFB6C1 100%)',
                          boxShadow: '0 4px 15px rgba(255,182,193,0.4)',
                        }}
                      />
                      {/* Bottom layer */}
                      <motion.div
                        className="w-64 h-24 rounded-lg mx-auto"
                        style={{
                          background: 'linear-gradient(135deg, #FFC6E3 0%, #FFD2C8 100%)',
                          boxShadow: '0 4px 15px rgba(255,182,193,0.4)',
                        }}
                      />
                    </div>

                    {/* Candles */}
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 flex gap-4">
                      {[...Array(3)].map((_, i) => (
                        <div key={i} className="relative">
                          {/* Candle */}
                          <motion.div
                            className="w-2 h-12 bg-white rounded-full"
                            animate={candlesLit ? { y: [0, -2, 0] } : {}}
                            transition={{
                              duration: 0.5,
                              repeat: candlesLit ? Infinity : 0,
                              delay: i * 0.1,
                            }}
                          />
                          {/* Flame */}
                          {candlesLit && (
                            <motion.div
                              className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-2xl"
                              animate={{
                                scale: [1, 1.2, 1],
                                opacity: [1, 0.8, 1],
                              }}
                              transition={{
                                duration: 0.5,
                                repeat: Infinity,
                                delay: i * 0.1,
                              }}
                            >
                              🔥
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Wish button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={candlesLit ? blowCandles : lightCandles}
                    className="mt-12 px-8 py-4 rounded-full text-lg font-bold transition-all"
                    style={{
                      background: candlesLit 
                        ? 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)'
                        : 'linear-gradient(135deg, #FF1493 0%, #FF69B4 100%)',
                      color: '#fff',
                      boxShadow: '0 4px 15px rgba(255,215,0,0.4)',
                      fontFamily: 'Poppins, sans-serif',
                    }}
                  >
                    {candlesLit ? (
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5" />
                        Make a Wish
                      </span>
                    ) : (
                      'Light candles again'
                    )}
                  </motion.button>

                  {/* Toast message */}
                  {!candlesLit && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 p-6 rounded-2xl"
                      style={{
                        background: 'linear-gradient(135deg, #FFF5F7 0%, #FFE8F0 100%)',
                        boxShadow: '0 4px 20px rgba(255,182,193,0.3)',
                      }}
                    >
                      <p
                        className="text-xl md:text-2xl font-medium text-gray-800 leading-relaxed"
                        style={{ fontFamily: 'Montserrat, sans-serif' }}
                      >
                        To the calm, funny, caring soul who makes every moment shine.
                        <br />
                        <span className="text-pink-600 font-bold">
                          Happy Birthday, Arundhutee. ✨
                        </span>
                      </p>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GiftBox;