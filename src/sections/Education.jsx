import { motion } from 'framer-motion';
import { GraduationCap, Landmark, Calendar, BookOpen } from 'lucide-react';

const academicDegrees = [
  {
    degree: "Master of Business Administration (MBA)",
    institution: "Aurora's PG College",
    duration: "2019 – 2021",
    specialization: "Operations & Management Studies",
    bullets: [
      "Acquired core competencies in organizational workflows, project operations, database processes, and strategy analysis.",
      "Conducted management case analyses to optimize standard operational cycles."
    ]
  },
  {
    degree: "Bachelor of Commerce (B.Com) - Computer Applications",
    institution: "Vaagdevi Degree College",
    duration: "2016 – 2019",
    specialization: "Computer Business Applications",
    bullets: [
      "Studied programming basics, spreadsheet architectures, database structures, and e-commerce models.",
      "Constructed static databases and basic scripts for commercial inventory record-keeping."
    ]
  }
];

const Education = () => {
  return (
    <section className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      {/* Background decoration lights */}
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] rounded-full bg-purple-500/5 blur-[90px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-sm font-mono text-purple-400 uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
            <GraduationCap className="w-4 h-4" /> Academic Background
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold font-display text-white">
            Education
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-4" />
        </div>

        {/* List of cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {academicDegrees.map((academic, idx) => (
            <motion.div
              key={academic.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group p-6 md:p-8 rounded-3xl glass-card border border-white/5 flex flex-col justify-between glass-card-hover"
            >
              <div className="space-y-4">
                {/* School emblem placeholder */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover:scale-110 transition-transform duration-300">
                    <Landmark className="w-5 h-5" />
                  </div>
                  
                  <div className="flex items-center gap-1 text-[11px] font-mono text-gray-500 bg-white/5 border border-white/5 px-2.5 py-0.5 rounded-full">
                    <Calendar className="w-3 h-3 text-purple-400" />
                    <span>{academic.duration}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="text-lg font-bold font-display text-white group-hover:text-purple-300 transition-colors">
                    {academic.degree}
                  </h4>
                  <h5 className="text-sm font-semibold font-display text-blue-400">
                    {academic.institution}
                  </h5>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-purple-300/80 font-mono bg-purple-500/5 border border-purple-500/10 w-fit px-2.5 py-0.5 rounded-md">
                  <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                  <span>{academic.specialization}</span>
                </div>

                <div className="border-t border-white/5 pt-4 space-y-2">
                  {academic.bullets.map((bullet, bulletIdx) => (
                    <p key={bulletIdx} className="text-xs text-gray-400 font-sans leading-relaxed">
                      {bullet}
                    </p>
                  ))}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
