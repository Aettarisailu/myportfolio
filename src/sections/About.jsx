import { motion } from 'framer-motion';
import { User, Server, Terminal, ShieldAlert, Cpu } from 'lucide-react';

const openRoles = [
  { name: "Software Development", description: "Building scalable backend services and system workflows." },
  { name: "Frontend Development", description: "Creating immersive, responsive, and pixel-perfect UI/UX." },
  { name: "MERN Stack Development", description: "Full stack delivery leveraging React, Node, Express, and Mongo." },
  { name: "Application Support", description: "Diagnosing API integrations, database locks, and performance bugs." },
  { name: "IT Operations", description: "Managing environments, version control, and client tickets." }
];

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full bg-blue-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-sm font-mono text-purple-400 uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
            <User className="w-4 h-4" /> About Me
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold font-display text-white">
            My Journey & Career Mission
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-4" />
        </div>

        {/* Narrative & Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Narrative description */}
          <div className="lg:col-span-7 space-y-6">
            <h4 className="text-xl font-bold font-display text-white">
              Bridging Operations and Software Engineering
            </h4>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed font-sans">
              I began my professional career in BPO process operations and technical support, where I learned the critical importance of client relations, system uptimes, and real-time technical troubleshooting. Over years of hands-on work, I discovered my deep passion for web architecture and software creation.
            </p>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed font-sans">
              Through rigorous self-guided study, building production-ready projects, and undertaking freelance client implementations, I transitioned into a competent full-stack developer. I specialize in the MERN stack (MongoDB, Express, React, Node.js), writing clean code, and deploying user-centric architectures.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 flex gap-4">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 h-fit">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-semibold text-white text-sm mb-1 font-display">Development</h5>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    Crafting optimized React frontends, robust REST APIs, and database models.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white/5 border border-white/5 flex gap-4">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 h-fit">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-semibold text-white text-sm mb-1 font-display">Troubleshooting</h5>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    Fast ticket diagnosis, system log auditing, and real-time live support.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side: Targeted Roles */}
          <div className="lg:col-span-5 space-y-6">
            <h4 className="text-lg font-bold font-display text-white mb-4 flex items-center gap-2">
              <Cpu className="w-5 h-5 text-purple-400" />
              Target Positions & Roles
            </h4>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="space-y-4"
            >
              {openRoles.map((role) => (
                <motion.div
                  key={role.name}
                  variants={itemVariants}
                  className="p-4 rounded-2xl glass-card border border-white/5 hover:border-purple-500/20 hover:bg-white/10 transition-all"
                >
                  <h5 className="text-sm font-semibold text-purple-300 font-display mb-1">
                    {role.name}
                  </h5>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {role.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
