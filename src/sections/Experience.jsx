import { motion } from 'framer-motion';
import { Calendar, Briefcase, ChevronRight, Award } from 'lucide-react';

const experiences = [
  {
    role: "Account Associate – Technical Support",
    company: "VXI Global Solutions",
    duration: "Sep 2024 – Apr 2026",
    highlights: [
      "Delivered real-time troubleshooting for Xfinity NOW services, diagnosing network issues, router configs, and streaming latency.",
      "Provided high-volume live chat technical assistance, consistently maintaining top-tier customer satisfaction (CSAT) scores.",
      "Managed incident lifecycle tracking using ticketing systems, ensuring escalation workflows were met with SLA compliance.",
      "Conducted technical diagnoses on hardware connectivity, system accounts, and network interfaces."
    ],
    skillsLearned: ["Technical Diagnosis", "Ticket Management", "Real-Time Troubleshooting", "SLA Compliance"]
  },
  {
    role: "Freelance Software Engineer",
    company: "Self-Employed / Independent",
    duration: "Sep 2022 – Aug 2024",
    highlights: [
      "Engineered the official responsive website for Amaravathi Naturo Tech utilizing a custom full-stack MERN pipeline.",
      "Designed and deployed the B-Organics MERN e-commerce platform incorporating shopping carts, payment states, and admin product panels.",
      "Developed the modern personal brand and portfolio web systems for NXOR Systems.",
      "Integrated secure email dispatch handlers using Nodemailer and Express to handle user contact notifications.",
      "Managed full lifecycle development including requirements, UI designs, code integration, hosting setup, and domain pointing."
    ],
    skillsLearned: ["React.js", "Node.js", "Express.js", "MongoDB", "Nodemailer", "Full Lifecycle"]
  },
  {
    role: "Trainee – Process Operations",
    company: "HGS (Hinduja Global Solutions)",
    duration: "Aug 2021 – Sep 2022",
    highlights: [
      "Processed healthcare insurance claims through enterprise databases with strict accuracy thresholds.",
      "Maintained a 98% operational accuracy rating, resolving compliance bottlenecks and data discrepancies.",
      "Interacted with internal mainframe applications for policy data validation and authorization checking.",
      "Adhered to HIPAA guidelines, ensuring data security and regulatory compliance on sensitive records."
    ],
    skillsLearned: ["Enterprise Mainframes", "HIPAA Compliance", "Data Validation", "98% Accuracy"]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-sm font-mono text-purple-400 uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
            <Briefcase className="w-4 h-4" /> Professional History
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold font-display text-white">
            Experience Timeline
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-4" />
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/10 md:pl-8 pl-6 space-y-12 max-w-4xl mx-auto">
          {experiences.map((exp, index) => {
            const isFirst = index === 0;
            return (
              <motion.div
                key={exp.company + exp.role}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
              >
                {/* Timeline node node */}
                <div className={`absolute -left-[31px] md:-left-[39px] top-1.5 w-4 h-4 rounded-full border-2 bg-[#0A0A0A] transition-all group-hover:scale-125 duration-300 ${
                  isFirst 
                    ? 'border-blue-400 shadow-[0_0_8px_rgba(59,130,246,0.8)]' 
                    : 'border-white/30'
                }`} />

                {/* Card Container */}
                <div className="p-6 md:p-8 rounded-3xl glass-card border border-white/5 hover:border-purple-500/20 glass-card-hover">
                  
                  {/* Card Header info */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <h4 className="text-lg font-bold font-display text-white group-hover:text-purple-300 transition-colors">
                        {exp.role}
                      </h4>
                      <h5 className="text-sm font-semibold font-display text-blue-400">
                        {exp.company}
                      </h5>
                    </div>
                    
                    <div className="flex items-center gap-1.5 text-xs text-gray-500 font-mono bg-white/5 px-3 py-1 rounded-full border border-white/5 w-fit">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.duration}
                    </div>
                  </div>

                  {/* Bullet Highlights */}
                  <ul className="space-y-2.5 mb-6">
                    {exp.highlights.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-400 font-sans leading-relaxed">
                        <ChevronRight className="w-4 h-4 text-purple-500 mt-1 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills Tag footer */}
                  <div className="flex flex-wrap gap-2 border-t border-white/5 pt-4">
                    <div className="flex items-center gap-1 mr-2 text-[10px] uppercase font-mono tracking-widest text-gray-500">
                      <Award className="w-3 h-3 text-purple-400" />
                      <span>Competencies:</span>
                    </div>
                    {exp.skillsLearned.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-white/5 border border-white/5 text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Experience;
