import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lottie from 'react-lottie-player';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef(null);
  const elephantRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    
    gsap.fromTo(
      section,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  const nicknames = [
    'Golu 💖',
    'Octopusu 🐙',
    'Galphulu Rosogullu 🧁',
    'Guju ✨',
  ];

  const triggerElephantConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#FFD2C8', '#FFC6E3', '#D9C7FF'],
    });
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 py-20"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 1 }}
          className="mb-8"
        >
          <h2
            className="text-5xl md:text-7xl font-bold mb-6"
            style={{
              fontFamily: 'Dancing Script, cursive',
              background: 'linear-gradient(135deg, #FF1493 0%, #FFD700 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '0 0 40px rgba(255,20,147,0.3)',
            }}
          >
            About the Birthday Girl
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl md:text-3xl mb-12 text-gray-800 font-medium leading-relaxed"
          style={{ fontFamily: 'Montserrat, sans-serif' }}
        >
          A melody-loving, book-devouring,
          <br />
          calm-yet-hilarious soul who makes life brighter.
        </motion.p>

        {/* Nickname chips */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {nicknames.map((name, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{
                scale: 1.1,
                rotate: [0, -5, 5, 0],
                transition: { duration: 0.3 },
              }}
              className="px-6 py-3 rounded-full text-lg font-bold"
              style={{
                background: 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)',
                color: '#FF1493',
                boxShadow: '0 4px 15px rgba(255,182,193,0.3)',
                fontFamily: 'Poppins, sans-serif',
              }}
            >
              {name}
            </motion.div>
          ))}
        </div>

        {/* Baby elephant */}
        <motion.div
          ref={elephantRef}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, type: 'spring' }}
          whileHover={{ scale: 1.2 }}
          onClick={triggerElephantConfetti}
          className="inline-block cursor-pointer"
        >
          <div className="relative">
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Lottie
                loop
                animationData={{
                  v: '5.7.4',
                  fr: 30,
                  ip: 0,
                  op: 60,
                  w: 150,
                  h: 150,
                  nm: 'Baby Elephant',
                  ddd: 0,
                  assets: [],
                  layers: [{
                    ddd: 0,
                    ind: 1,
                    ty: 4,
                    nm: 'elephant',
                    sr: 1,
                    ks: {
                      o: { a: 0, k: 100 },
                      r: { a: 1, k: [{ t: 0, s: [0], e: [5] }, { t: 30, s: [5], e: [0] }, { t: 60, s: [0] }] },
                      p: { a: 0, k: [75, 75, 0] },
                      a: { a: 0, k: [0, 0, 0] },
                      s: { a: 0, k: [100, 100, 100] },
                    },
                    shapes: [],
                  }],
                }}
                play
                style={{ width: 150, height: 150 }}
              />
              <div className="text-6xl">🐘</div>
            </motion.div>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute -top-2 -right-2"
            >
              <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-4 text-sm text-pink-600 font-medium"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Click the baby elephant for a surprise! 🎊
        </motion.p>
      </div>
    </section>
  );
};

export default AboutSection;