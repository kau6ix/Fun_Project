import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react';

const PhotoCarousel = () => {
  const photos = [
    {
      url: 'https://customer-assets.emergentagent.com/job_goluturns24/artifacts/ch8i7rak_20250720_163524.jpg',
      caption: '"Could she BE any more adorable?" - Friends style 💕',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_goluturns24/artifacts/p3ili1n2_20250720_175549.jpg',
      caption: '"Captain Holt would call this: \'Perfection with glitter.\'" ✨',
    },
    {
      url: 'https://customer-assets.emergentagent.com/job_goluturns24/artifacts/y4q9fooz_IMG-20250928-WA0181.jpg',
      caption: '"True story — she\'s everyone\'s favorite." 💖',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [hearts, setHearts] = useState([]);

  const nextPhoto = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  useEffect(() => {
    const interval = setInterval(nextPhoto, 5000);
    return () => clearInterval(interval);
  }, []);

  const createHeart = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    
    setHearts((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((heart) => heart.id !== id));
    }, 1000);
  };

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.8,
    }),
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
          Memories & Moments 📸✨
        </motion.h2>

        <div className="relative">
          {/* Photo container */}
          <div 
            className="relative h-[500px] md:h-[600px] overflow-hidden rounded-3xl"
            onMouseMove={createHeart}
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: 'spring', stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute w-full h-full"
              >
                <div className="relative w-full h-full p-8">
                  {/* Heart frame effect */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: 'linear-gradient(135deg, #FFC6E3 0%, #FFD2C8 100%)',
                      filter: 'blur(20px)',
                      opacity: 0.5,
                    }}
                    animate={{
                      scale: [1, 1.05, 1],
                      opacity: [0.5, 0.7, 0.5],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                  />

                  {/* Image */}
                  <motion.img
                    src={photos[currentIndex].url}
                    alt="Arundhutee"
                    className="relative w-full h-full object-cover rounded-full shadow-2xl"
                    style={{
                      border: '8px solid',
                      borderImage: 'linear-gradient(135deg, #FFD2C8, #FFC6E3, #D9C7FF) 1',
                    }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  />

                  {/* Floating hearts on hover */}
                  {hearts.map((heart) => (
                    <motion.div
                      key={heart.id}
                      initial={{ x: heart.x, y: heart.y, opacity: 1, scale: 0 }}
                      animate={{ 
                        y: heart.y - 100, 
                        opacity: 0,
                        scale: 1,
                      }}
                      transition={{ duration: 1 }}
                      className="absolute pointer-events-none"
                    >
                      <Heart className="w-6 h-6 text-pink-500 fill-pink-500" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Caption */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <p
              className="text-2xl md:text-3xl font-medium text-gray-800"
              style={{ fontFamily: 'Montserrat, sans-serif' }}
            >
              {photos[currentIndex].caption}
            </p>
          </motion.div>

          {/* Navigation buttons */}
          <button
            onClick={prevPhoto}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center transition-all"
            style={{
              background: 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)',
              boxShadow: '0 4px 15px rgba(255,182,193,0.3)',
            }}
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={nextPhoto}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center transition-all"
            style={{
              background: 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)',
              boxShadow: '0 4px 15px rgba(255,182,193,0.3)',
            }}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>

          {/* Progress dots */}
          <div className="flex justify-center gap-3 mt-6">
            {photos.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className="w-3 h-3 rounded-full transition-all"
                style={{
                  background:
                    index === currentIndex
                      ? 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)'
                      : '#E5E7EB',
                }}
                whileHover={{ scale: 1.3 }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhotoCarousel;