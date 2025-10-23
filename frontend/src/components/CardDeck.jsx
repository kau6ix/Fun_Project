import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Mail } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';

const CardDeck = () => {
  const [currentCard, setCurrentCard] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const cards = [
    'Happy 24th Birthday, Arundhutee 💖',
    'aka my Golu • Guju • Puku • Golpgappa • Rosogullu • Octopusu 🐙 ✨',
    'If life were Friends: The One Where Arundhutee Outshines the Universe.',
    'You\'re calm, caring, and hilariously dramatic — the perfect episode.',
    'Monica\'s warmth, Pam\'s soul, and Peralta\'s chaos… listening to Queen & Rabindra Sangeet.',
    'Every moment with you is my favorite scene — sometimes silly, always precious.',
    '1.1 years in — and it still feels like the best plot twist.',
    'Here\'s to big dreams, tiny inside jokes, and team baby-elephant 🐘.',
    'Blow a kiss at the mic 💕 (or tap) to send confetti.',
    'With love and a baby elephant hug, — Kaushik 💕',
  ];

  const nextCard = () => {
    if (currentCard < cards.length - 1) {
      setCurrentCard((prev) => prev + 1);
    }
  };

  const prevCard = () => {
    if (currentCard > 0) {
      setCurrentCard((prev) => prev - 1);
    }
  };

  const sendConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FFD2C8', '#FFC6E3', '#D9C7FF', '#B8F1F1'],
    });
  };

  const openFullLetter = () => {
    setShowModal(true);
    // Falling petals effect
    const colors = ['#FFD2C8', '#FFC6E3', '#D9C7FF'];
    const end = Date.now() + 3000;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-4xl mx-auto w-full">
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
          A Special Message 💌
        </motion.h2>

        {/* Card deck */}
        <div className="relative h-[400px] mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCard}
              initial={{ rotateY: 90, opacity: 0, scale: 0.8 }}
              animate={{ rotateY: 0, opacity: 1, scale: 1 }}
              exit={{ rotateY: -90, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="absolute inset-0"
              style={{ perspective: 1000 }}
            >
              <motion.div
                className="w-full h-full rounded-3xl p-12 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 50%, #D9C7FF 100%)',
                  boxShadow: '0 20px 60px rgba(255,182,193,0.4)',
                }}
                whileHover={{ scale: 1.02, boxShadow: '0 25px 70px rgba(255,182,193,0.5)' }}
              >
                <p
                  className="text-2xl md:text-4xl font-bold text-center text-white leading-relaxed"
                  style={{
                    fontFamily: 'Poppins, sans-serif',
                    textShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  }}
                >
                  {cards[currentCard]}
                </p>

                {/* Sparkle trail effect */}
                <motion.div
                  className="absolute -top-4 -right-4 w-20 h-20 rounded-full"
                  style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)',
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <motion.button
            onClick={prevCard}
            disabled={currentCard === 0}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 rounded-full flex items-center justify-center disabled:opacity-30 transition-all"
            style={{
              background: 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)',
              boxShadow: '0 4px 15px rgba(255,182,193,0.3)',
            }}
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </motion.button>

          <div className="flex gap-2">
            {cards.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full transition-all"
                style={{
                  background:
                    index === currentCard
                      ? 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)'
                      : '#E5E7EB',
                }}
              />
            ))}
          </div>

          <motion.button
            onClick={nextCard}
            disabled={currentCard === cards.length - 1}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-14 h-14 rounded-full flex items-center justify-center disabled:opacity-30 transition-all"
            style={{
              background: 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)',
              boxShadow: '0 4px 15px rgba(255,182,193,0.3)',
            }}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </motion.button>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {currentCard === 8 && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={sendConfetti}
              className="px-8 py-4 rounded-full text-lg font-bold transition-all"
              style={{
                background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
                color: '#fff',
                boxShadow: '0 4px 15px rgba(255,215,0,0.4)',
                fontFamily: 'Poppins, sans-serif',
              }}
            >
              Send Confetti 🎉
            </motion.button>
          )}

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openFullLetter}
            className="px-8 py-4 rounded-full text-lg font-bold flex items-center gap-2 transition-all"
            style={{
              background: 'linear-gradient(135deg, #FF1493 0%, #FF69B4 100%)',
              color: '#fff',
              boxShadow: '0 4px 15px rgba(255,20,147,0.4)',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            <Mail className="w-5 h-5" />
            Open Full Letter
          </motion.button>
        </div>
      </div>

      {/* Full letter modal */}
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto"
          style={{
            background: 'linear-gradient(135deg, #FFF5F7 0%, #FFE8F0 100%)',
          }}
        >
          <DialogHeader>
            <DialogTitle
              className="text-4xl font-bold text-center mb-6"
              style={{
                fontFamily: 'Dancing Script, cursive',
                color: '#FF1493',
              }}
            >
              For My Dearest Arundhutee 💖
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 text-lg leading-relaxed" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            {cards.map((card, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-gray-800"
              >
                {card}
              </motion.p>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CardDeck;