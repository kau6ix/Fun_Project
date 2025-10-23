import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import confetti from 'canvas-confetti';

import WelcomeSplash from '../components/WelcomeSplash';
import MusicController from '../components/MusicController';
import AboutSection from '../components/AboutSection';
import PhotoCarousel from '../components/PhotoCarousel';
import CardDeck from '../components/CardDeck';
import GiftBox from '../components/GiftBox';
import LyricsWall from '../components/LyricsWall';
import BookSection from '../components/BookSection';
import Footer from '../components/Footer';

gsap.registerPlugin(ScrollTrigger);

const BirthdayPage = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const [audioProgress, setAudioProgress] = useState(0);

  const particlesInit = async (engine) => {
    await loadSlim(engine);
  };

  const handleStartParty = () => {
    setShowSplash(false);
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.play();
    }
    // Confetti burst
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFD2C8', '#FFC6E3', '#D9C7FF', '#B8F1F1']
    });
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const updateProgress = () => {
        const progress = (audio.currentTime / audio.duration) * 100;
        setAudioProgress(progress);
      };
      audio.addEventListener('timeupdate', updateProgress);
      return () => audio.removeEventListener('timeupdate', updateProgress);
    }
  }, []);

  return (
    <div className="relative min-h-screen sparkler-cursor">
      {/* Background particles */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          fullScreen: { enable: true, zIndex: 0 },
          background: {
            gradient: {
              start: { value: '#FFC6E3' },
              stop: { value: '#FFD2C8' },
            },
          },
          particles: {
            number: { value: 50, density: { enable: true, area: 800 } },
            color: { value: ['#FFD2C8', '#FFC6E3', '#D9C7FF', '#B8F1F1'] },
            shape: { type: ['circle', 'star'] },
            opacity: {
              value: 0.6,
              random: true,
              animation: { enable: true, speed: 1, minimumValue: 0.3 },
            },
            size: {
              value: 4,
              random: true,
              animation: { enable: true, speed: 2, minimumValue: 1 },
            },
            move: {
              enable: true,
              speed: 1,
              direction: 'top',
              random: true,
              straight: false,
              outModes: { default: 'out' },
            },
          },
        }}
      />

      {/* Hidden audio element */}
      <audio ref={audioRef} loop>
        <source src="/birthday-melody.mp3" type="audio/mp3" />
      </audio>

      {/* Music Controller */}
      {!showSplash && (
        <MusicController
          isPlaying={isPlaying}
          onToggle={toggleMusic}
          progress={audioProgress}
        />
      )}

      {/* Welcome Splash */}
      <AnimatePresence>
        {showSplash && <WelcomeSplash onStart={handleStartParty} />}
      </AnimatePresence>

      {/* Main Content */}
      {!showSplash && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10"
        >
          <AboutSection />
          <PhotoCarousel />
          <CardDeck />
          <GiftBox />
          <LyricsWall />
          <BookSection />
          <Footer />
        </motion.div>
      )}
    </div>
  );
};

export default BirthdayPage;