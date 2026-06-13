import { motion } from 'framer-motion';
import { Cpu, Terminal, Database, Settings, Layout } from 'lucide-react';

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Layout,
    colorClass: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    glowClass: "group-hover:border-purple-500/30",
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "Responsive Design", level: 92 },
      { name: "Tailwind CSS", level: 90 }
    ]
  },
  {
    title: "Backend Engineering",
    icon: Terminal,
    colorClass: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    glowClass: "group-hover:border-blue-500/30",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 84 },
      { name: "REST APIs", level: 88 },
      { name: "Nodemailer Integration", level: 90 }
    ]
  },
  {
    title: "Databases & Storage",
    icon: Database,
    colorClass: "text-green-400 bg-green-500/10 border-green-500/20",
    glowClass: "group-hover:border-green-500/30",
    skills: [
      { name: "MongoDB", level: 82 },
      { name: "SQLite", level: 78 }
    ]
  },
  {
    title: "Tools & Methodologies",
    icon: Settings,
    colorClass: "text-pink-400 bg-pink-500/10 border-pink-500/20",
    glowClass: "group-hover:border-pink-500/30",
    skills: [
      { name: "Git & GitHub", level: 86 },
      { name: "VS Code", level: 92 },
      { name: "Hostinger / Vercel Deployment", level: 80 },
      { name: "Agile / Scrum Methodologies", level: 85 }
    ]
  }
];

const Skills = () => {
  return (
    <section id="skills" className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      {/* Ambient gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-sm font-mono text-purple-400 uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
            <Cpu className="w-4 h-4" /> Core Capabilities
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold font-display text-white">
            Technical Skillset
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-4" />
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillGroups.map((group, groupIdx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: groupIdx * 0.1 }}
                className="group p-6 md:p-8 rounded-3xl glass-card border border-white/5 glass-card-hover"
              >
                {/* Group Title Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-xl border border-white/10 ${group.colorClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold font-display text-white">
                    {group.title}
                  </h4>
                </div>

                {/* Skills Level Indicators */}
                <div className="space-y-4">
                  {group.skills.map((skill) => (
                    <div key={skill.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-300 font-medium font-sans">
                          {skill.name}
                        </span>
                        <span className="text-gray-500 font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      
                      {/* Bar tracker */}
                      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Skills;
