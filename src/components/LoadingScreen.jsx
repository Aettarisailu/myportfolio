import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  
  const loadingTexts = [
    "Establishing connection...",
    "Initializing assets...",
    "Compiling skills dashboard...",
    "Optimizing experiences...",
    "Almost there...",
    "Welcome to Sailu's Space"
  ];

  useEffect(() => {
    // Increment progress counter
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            onComplete();
          }, 800);
          return 100;
        }
        // Random increment for a natural loading feel
        const diff = Math.floor(Math.random() * 10) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 120);

    // Transition loading subtexts
    const textInterval = setInterval(() => {
      setTextIndex((prev) => (prev < loadingTexts.length - 1 ? prev + 1 : prev));
    }, 1200);

    return () => {
      clearInterval(progressInterval);
      clearInterval(textInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A] font-sans"
    >
      {/* Background ambient light */}
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] rounded-full bg-blue-500/10 blur-[80px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-purple-500/10 blur-[80px]" />

      <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">
        {/* Logo / Icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-tr from-blue-500 to-purple-600 p-[1.5px] shadow-[0_0_20px_rgba(139,92,246,0.3)]">
            <div className="flex items-center justify-center w-full h-full rounded-[14px] bg-[#0A0A0A]">
              <span className="text-2xl font-bold font-display text-gradient-primary">AS</span>
            </div>
          </div>
        </motion.div>

        {/* Loading Text */}
        <motion.h2 
          key={textIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-lg font-medium tracking-wide text-gray-300 min-h-[28px]"
        >
          {loadingTexts[textIndex]}
        </motion.h2>

        {/* Progress Value */}
        <div className="mt-4 mb-2 text-4xl font-extrabold font-display tracking-tight text-white">
          {progress}%
        </div>

        {/* Outer bar */}
        <div className="relative w-64 h-[4px] rounded-full bg-gray-800 overflow-hidden">
          {/* Inner animated bar */}
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>
        
        <div className="mt-8 text-xs font-mono text-gray-500 uppercase tracking-widest">
          Aettari Sailu Portfolio v1.0
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
