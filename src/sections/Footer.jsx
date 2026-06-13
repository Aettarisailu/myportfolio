import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#07070B] py-12 overflow-hidden">
      {/* Visual top border line indicator */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative z-10">
        
        {/* Left column: Branding */}
        <div className="text-center md:text-left space-y-2">
          <div className="flex items-center justify-center md:justify-start gap-2">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-600 p-[1px]">
              <div className="flex items-center justify-center w-full h-full rounded-[7px] bg-[#0A0A0A]">
                <span className="text-[10px] font-extrabold font-display text-gradient-primary">AS</span>
              </div>
            </div>
            <span className="text-sm font-semibold tracking-wide text-white font-display">
              Aettari Sailu
            </span>
          </div>
          <p className="text-[11px] text-gray-500 font-sans">
            Crafting premium digital architectures with engineering precision.
          </p>
        </div>

        {/* Center column: Copyright */}
        <div className="text-center text-xs text-gray-500 font-sans">
          &copy; {new Date().getFullYear()} Aettari Sailu. All rights reserved.
          <span className="block text-[10px] text-gray-600 mt-1">
            Built using React, Tailwind v4, & Framer Motion.
          </span>
        </div>

        {/* Right column: Socials & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-end gap-6">
          <div className="flex gap-4 items-center">
            <a
              href="https://github.com/aettarisailu"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/aettarisailu/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-white transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:nanisaiofficial5@gmail.com"
              className="text-gray-500 hover:text-white transition-colors"
              aria-label="Email Sailu"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/5 border border-white/5 hover:border-white/20 text-gray-400 hover:text-white transition-all cursor-pointer"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
