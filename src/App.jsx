import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Core Components
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import ParticleBg from './components/ParticleBg';
import Navbar from './components/Navbar';

// Page Sections
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Achievements from './sections/Achievements';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorType, setCursorType] = useState('default');

  // Track mouse coordinates for premium custom cursor
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Track cursor type changes on hovers
  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.getAttribute('role') === 'button';
      
      setCursorType(isClickable ? 'hover' : 'default');
    };

    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative min-h-screen flex flex-col bg-[#0A0A0A] selection:bg-purple-500/20 selection:text-purple-300"
        >
          {/* Top reading scroll bar */}
          <ScrollProgress />

          {/* Interactive node background canvas */}
          <ParticleBg />

          {/* Premium Custom Cursor (desktop only) */}
          <div className="hidden lg:block">
            {/* Main cursor outer frame */}
            <motion.div
              className="custom-cursor"
              animate={{
                x: mousePosition.x,
                y: mousePosition.y,
                scale: cursorType === 'hover' ? 1.5 : 1,
                borderColor: cursorType === 'hover' ? 'rgba(59, 130, 246, 0.8)' : 'rgba(139, 92, 246, 0.8)',
                backgroundColor: cursorType === 'hover' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(139, 92, 246, 0)'
              }}
              transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.4 }}
            />
            {/* Centered precision dot */}
            <div
              className="custom-cursor-dot"
              style={{
                left: `${mousePosition.x}px`,
                top: `${mousePosition.y}px`
              }}
            />
          </div>

          {/* Navigation Menu */}
          <Navbar />

          {/* Layout Container */}
          <main className="flex-grow">
            <Hero />
            <div className="max-w-7xl mx-auto border-l border-r border-white/5 relative">
              {/* Vertical section dividers / mesh layout borders */}
              <div className="absolute top-0 bottom-0 left-1/4 w-[1px] bg-white/[0.02] pointer-events-none" />
              <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/[0.02] pointer-events-none" />
              <div className="absolute top-0 bottom-0 left-3/4 w-[1px] bg-white/[0.02] pointer-events-none" />

              <About />
              <Experience />
              <Skills />
              <Projects />
              <Achievements />
              <Education />
              <Contact />
            </div>
          </main>

          {/* Footer branding */}
          <Footer />

        </motion.div>
      )}
    </>
  );
}

export default App;
