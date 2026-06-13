import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, Briefcase, FileDown } from 'lucide-react';

const roles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Technical Support Engineer"
];

const Hero = () => {
  const [currentRole, setCurrentRole] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect logic
  useEffect(() => {
    const activeWord = roles[roleIndex];
    let typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === activeWord.length) {
      // Pause at full word
      typingSpeed = 2000;
      setIsDeleting(true);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      typingSpeed = 500;
    }

    const timer = setTimeout(() => {
      setCurrentRole(
        isDeleting 
          ? activeWord.substring(0, charIndex - 1) 
          : activeWord.substring(0, charIndex + 1)
      );
      setCharIndex((prev) => (isDeleting ? prev - 1 : prev + 1));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background ambient radial gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Text details */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 text-blue-300">
              Available for Opportunities
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-2"
          >
            <h3 className="text-gray-400 font-display font-medium text-lg md:text-xl tracking-wide">
              Hello, I am
            </h3>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold font-display tracking-tight text-white">
              Aettari <span className="text-gradient-primary">Sailu</span>
            </h1>
          </motion.div>

          {/* Typing Role Box */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="min-h-[40px] flex items-center justify-center lg:justify-start"
          >
            <h2 className="text-xl sm:text-2xl font-mono text-gray-300 font-light flex items-center gap-1">
              <span className="text-blue-400 font-semibold">&gt;</span> {currentRole}
              <span className="inline-block w-[2px] h-6 bg-purple-500 animate-pulse" />
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
          >
            A self-taught software engineering professional transitioning from BPO operations. Specializing in responsive React systems, backend Node architectures, and real-time IT troubleshooting.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm transition-all shadow-[0_0_20px_rgba(139,92,246,0.25)] hover:shadow-[0_0_30px_rgba(139,92,246,0.35)] w-full sm:w-auto text-center justify-center cursor-pointer"
            >
              <Briefcase className="w-4 h-4" />
              View Projects
            </a>
            
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold text-sm transition-all w-full sm:w-auto text-center justify-center cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              Contact Me
            </a>

            <a
              href="#contact" // In contact section they can request or download
              onClick={() => {
                alert("Resume download requested! Formulating resume contents. Ready to receive info in Contact section.");
              }}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 hover:border-purple-500/40 text-purple-300 font-semibold text-sm transition-all w-full sm:w-auto text-center justify-center cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              Download Resume
            </a>
          </motion.div>
        </div>

        {/* Right Geometric/Interactive Avatar */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 1, bounce: 0.2, delay: 0.2 }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96"
          >
            {/* Ambient pulse ring */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-600/20 blur-xl animate-pulse-slow pointer-events-none" />

            {/* Glowing borders */}
            <div className="absolute inset-2 rounded-full border border-white/5 pointer-events-none" />
            <div className="absolute inset-4 rounded-full border border-purple-500/10 animate-float-slow pointer-events-none" />
            <div className="absolute inset-8 rounded-full border border-blue-500/10 animate-float-slower pointer-events-none" />

            {/* Main Avatar Body container */}
            <div className="absolute inset-12 rounded-full overflow-hidden bg-gradient-to-tr from-blue-900/30 via-[#0E0E18] to-purple-900/30 border border-white/10 flex items-center justify-center shadow-inner">
              <img
                src="https://res.cloudinary.com/dexueorjm/image/upload/v1772717911/Sailu_aettari2_mhs6r6.png"
                alt="Aettari Sailu"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-110"
              />
            </div>
            
            {/* Float badges */}
            <div className="absolute -top-2 -right-2 p-3 glass-card rounded-2xl flex items-center gap-2 animate-float-slow">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
              <span className="text-[10px] font-mono text-gray-300">Active Engineer</span>
            </div>

            <div className="absolute -bottom-2 -left-2 p-3 glass-card rounded-2xl flex items-center gap-2 animate-float-slower">
              <span className="text-[10px] font-mono text-gray-300">Self-Taught Dev</span>
            </div>
          </motion.div>
        </div>

      </div>

      {/* Down indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer opacity-70 hover:opacity-100 transition-opacity">
        <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown className="w-4 h-4 text-purple-400" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
