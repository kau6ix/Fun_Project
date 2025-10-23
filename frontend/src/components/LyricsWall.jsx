import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Sparkles } from 'lucide-react';

const LyricsWall = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  const lyrics = [
    { text: 'You are the best thing that\'s ever been mine.', artist: 'Taylor Swift' },
    { text: 'Tumi robe nirobe, hridoy amaar…', artist: 'Rabindra Sangeet' },
    { text: 'Cause all of me loves all of you.', artist: 'John Legend - All of Me' },
    { text: 'I just called to say I love you.', artist: 'Stevie Wonder' },
    { text: 'I like me better when I\'m with you.', artist: 'Lauv' },
    { text: 'Nothing\'s gonna change my love for you.', artist: 'George Benson' },
    { text: 'I\'m so in love with you, and I hope you know…', artist: 'Frank Ocean - Thinkin Bout You' },
    { text: 'You\'re still the one I run to, the one that I belong to.', artist: 'Shania Twain' },
    { text: 'I could hold you for a million years, to make you feel my love.', artist: 'Adele - Make You Feel My Love' },
    { text: 'When you smile, the whole world stops and stares for a while.', artist: 'Bruno Mars - Just The Way You Are' },
    { text: 'I found a love, for me. Darling, just dive right in.', artist: 'Ed Sheeran - Perfect' },
    { text: 'You\'re beautiful, it\'s true.', artist: 'James Blunt - You\'re Beautiful' },
    { text: 'I will always love you.', artist: 'Whitney Houston' },
    { text: 'At last, my love has come along.', artist: 'Etta James - At Last' },
    { text: 'Wise men say, only fools rush in…', artist: 'Elvis Presley - Can\'t Help Falling in Love' },
    { text: 'You are my sunshine, my only sunshine.', artist: 'Classic Love Song' },
    { text: 'The way you look tonight takes my breath away.', artist: 'Frank Sinatra - The Way You Look Tonight' },
    { text: 'I wanna dance with somebody, with somebody who loves me.', artist: 'Whitney Houston' },
    { text: 'Endless love, my love for you.', artist: 'Diana Ross & Lionel Richie' },
    { text: 'I can\'t help falling in love with you.', artist: 'Elvis Presley' },
  ];

  const currentLyric = lyrics[currentIndex];

  useEffect(() => {
    if (isTyping) {
      const text = currentLyric.text;
      let index = 0;
      setDisplayedText('');

      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayedText((prev) => prev + text[index]);
          index++;
        } else {
          setIsTyping(false);
          clearInterval(interval);
        }
      }, 50);

      return () => clearInterval(interval);
    }
  }, [currentIndex, isTyping]);

  const revealNextLine = () => {
    setIsTyping(true);
    setCurrentIndex((prev) => (prev + 1) % lyrics.length);
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-5xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-bold text-center mb-16"
          style={{
            fontFamily: 'Dancing Script, cursive',
            background: 'linear-gradient(135deg, #FF1493 0%, #FFD700 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Lyrics Wall 🎵💖
        </motion.h2>

        {/* Lyrics display */}
        <div className="relative mb-12">
          <motion.div
            className="p-12 rounded-3xl relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            }}
            whileHover={{ scale: 1.02 }}
          >
            {/* Neon glow effect */}
            <motion.div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(circle, rgba(255,105,180,0.2) 0%, transparent 70%)',
              }}
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            />

            {/* Typewriter text */}
            <div className="relative z-10 text-center min-h-[150px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p
                    className="text-3xl md:text-5xl font-bold mb-4"
                    style={{
                      fontFamily: 'Poppins, sans-serif',
                      color: '#FFD2C8',
                      textShadow: '0 0 20px rgba(255,105,180,0.8), 0 0 40px rgba(255,182,193,0.4)',
                    }}
                  >
                    {displayedText}
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                    >
                      |
                    </motion.span>
                  </p>
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="text-lg text-pink-300 font-medium"
                    style={{ fontFamily: 'Montserrat, sans-serif' }}
                  >
                    — {currentLyric.artist}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Equalizer bars */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-1">
              {[...Array(7)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 rounded-full"
                  style={{ background: 'linear-gradient(to top, #FFD2C8, #FFC6E3)' }}
                  animate={{
                    height: [10, 25, 10],
                  }}
                  transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Reveal button */}
        <div className="text-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={revealNextLine}
            className="px-8 py-4 rounded-full text-lg font-bold flex items-center gap-2 mx-auto transition-all"
            style={{
              background: 'linear-gradient(135deg, #FF1493 0%, #FF69B4 100%)',
              color: '#fff',
              boxShadow: '0 4px 15px rgba(255,20,147,0.4)',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            <Sparkles className="w-5 h-5" />
            Reveal another line 💌
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default LyricsWall;