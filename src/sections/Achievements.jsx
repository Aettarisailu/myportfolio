import { motion } from 'framer-motion';
import { Award, ShieldCheck, Users, CodeXml } from 'lucide-react';

const stats = [
  {
    icon: CodeXml,
    num: "3",
    label: "Production-Ready Applications",
    desc: "Designed and engineered full lifecycle solutions (Amaravathi Naturo, B-Organics, NXOR Systems) mapped for public launch.",
    colorClass: "text-blue-400 bg-blue-500/10 border-blue-500/20"
  },
  {
    icon: Users,
    num: "1,000+",
    label: "Active Users Served",
    desc: "Delivered scalable ecommerce layouts and client applications optimized to handle multi-user traffic streams.",
    colorClass: "text-purple-400 bg-purple-500/10 border-purple-500/20"
  },
  {
    icon: ShieldCheck,
    num: "98%",
    label: "Operational Accuracy",
    desc: "Maintained top-tier compliance, policy checks, and database validation rates during data operations at HGS.",
    colorClass: "text-green-400 bg-green-500/10 border-green-500/20"
  },
  {
    icon: Award,
    num: "100%",
    label: "Engineering Transition Success",
    desc: "Successfully transitioned from BPO operational workflows to software engineering roles via self-guided study.",
    colorClass: "text-pink-400 bg-pink-500/10 border-pink-500/20"
  }
];

const Achievements = () => {
  return (
    <section className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      {/* Background grid ambient layer */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-sm font-mono text-purple-400 uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
            <Award className="w-4 h-4" /> Performance Metrics
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold font-display text-white">
            Key Achievements
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-4" />
        </div>

        {/* Stats list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-3xl glass-card border border-white/5 flex flex-col justify-between glass-card-hover text-center md:text-left"
              >
                <div>
                  {/* Icon circle */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border border-white/10 mb-6 mx-auto md:mx-0 ${stat.colorClass}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  {/* Big indicator */}
                  <div className="text-4xl sm:text-5xl font-extrabold font-display text-white tracking-tight mb-2">
                    {stat.num}
                  </div>
                  
                  <h4 className="text-sm font-semibold font-display text-gray-200 mb-2">
                    {stat.label}
                  </h4>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed font-sans mt-2">
                  {stat.desc}
                </p>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Achievements;
