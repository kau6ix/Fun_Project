import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';

const BookSection = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  const pages = [
    {
      quote: '"Love is not about how many days, weeks, or months you\'ve been together, it\'s all about how much you love each other every day."',
      author: 'Unknown',
    },
    {
      quote: '"In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine."',
      author: 'Maya Angelou',
    },
    {
      quote: '"The best thing to hold onto in life is each other."',
      author: 'Audrey Hepburn',
    },
    {
      quote: '"I have found the one whom my soul loves."',
      author: 'Song of Solomon 3:4',
    },
    {
      quote: '"You are my today and all of my tomorrows."',
      author: 'Leo Christopher',
    },
  ];

  const nextPage = () => {
    if (!isFlipping && currentPage < pages.length - 1) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage((prev) => prev + 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  const prevPage = () => {
    if (!isFlipping && currentPage > 0) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage((prev) => prev - 1);
        setIsFlipping(false);
      }, 300);
    }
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
          For the Booklover 📚
        </motion.h2>

        <div className="relative">
          {/* Book */}
          <motion.div
            initial={{ scale: 0, rotateY: -90 }}
            whileInView={{ scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', duration: 1 }}
            className="relative"
            style={{ perspective: 1000 }}
          >
            <div
              className="relative w-full max-w-3xl mx-auto rounded-2xl p-12 md:p-16"
              style={{
                background: 'linear-gradient(135deg, #F5E6D3 0%, #FFF8E7 100%)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.2), inset 0 0 20px rgba(0,0,0,0.05)',
              }}
            >
              {/* Bookmark ribbon */}
              <div
                className="absolute top-0 right-12 w-8 h-full"
                style={{
                  background: 'linear-gradient(135deg, #FF1493 0%, #FF69B4 100%)',
                  clipPath: 'polygon(0 0, 100% 0, 50% 20px, 0 40px)',
                }}
              >
                <p
                  className="absolute top-8 left-1/2 transform -translate-x-1/2 -rotate-90 text-xs text-white font-bold whitespace-nowrap"
                  style={{ fontFamily: 'Poppins, sans-serif' }}
                >
                  Her Favorites
                </p>
              </div>

              {/* Page content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPage}
                  initial={{ rotateY: isFlipping ? 90 : 0, opacity: 0 }}
                  animate={{ rotateY: 0, opacity: 1 }}
                  exit={{ rotateY: -90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="min-h-[300px] flex flex-col justify-center"
                >
                  <BookOpen className="w-12 h-12 text-pink-600 mx-auto mb-6" />
                  
                  <p
                    className="text-2xl md:text-3xl font-medium text-gray-800 text-center mb-8 leading-relaxed"
                    style={{
                      fontFamily: 'Montserrat, sans-serif',
                      fontStyle: 'italic',
                    }}
                  >
                    {pages[currentPage].quote}
                  </p>

                  <p
                    className="text-lg text-pink-600 text-center font-bold"
                    style={{ fontFamily: 'Poppins, sans-serif' }}
                  >
                    — {pages[currentPage].author}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Page number */}
              <div className="absolute bottom-4 right-8 text-sm text-gray-500 font-medium">
                Page {currentPage + 1} of {pages.length}
              </div>

              {/* Paper texture overlay */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{
                  backgroundImage: 'url("data:image/svg+xml,%3Csvg width="100" height="100" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence baseFrequency="0.9" numOctaves="4" /%3E%3C/filter%3E%3Crect width="100" height="100" filter="url(%23noise)" opacity="0.05" /%3E%3C/svg%3E")',
                }}
              />
            </div>
          </motion.div>

          {/* Navigation buttons */}
          <motion.button
            onClick={prevPage}
            disabled={currentPage === 0}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center disabled:opacity-30 transition-all"
            style={{
              background: 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)',
              boxShadow: '0 4px 15px rgba(255,182,193,0.3)',
            }}
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </motion.button>

          <motion.button
            onClick={nextPage}
            disabled={currentPage === pages.length - 1}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full flex items-center justify-center disabled:opacity-30 transition-all"
            style={{
              background: 'linear-gradient(135deg, #FFD2C8 0%, #FFC6E3 100%)',
              boxShadow: '0 4px 15px rgba(255,182,193,0.3)',
            }}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default BookSection;