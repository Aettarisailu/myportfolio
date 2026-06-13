import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, AlertCircle, FileCode } from 'lucide-react';

const ProjectModal = ({ project, isOpen, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#020205]/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.15 }}
            className="relative w-full max-w-4xl max-h-[85vh] md:max-h-[80vh] overflow-y-auto rounded-3xl glass-card border border-white/10 shadow-[0_20px_50px_rgba(139,92,246,0.15)] z-10 flex flex-col"
          >
            {/* Header image / banner placeholder */}
            <div className="relative h-44 md:h-60 bg-gradient-to-r from-blue-900/40 via-purple-900/40 to-indigo-900/40 flex items-center justify-center overflow-hidden border-b border-white/5">
              <div className="absolute inset-0 bg-grid-pattern opacity-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C14] to-transparent" />
              
              <div className="relative z-10 text-center px-4">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-medium tracking-wide bg-purple-500/10 border border-purple-500/30 text-purple-300">
                  {project.category}
                </span>
                <h3 className="mt-2 text-2xl md:text-4xl font-extrabold tracking-tight font-display text-white">
                  {project.title}
                </h3>
              </div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/40 border border-white/10 text-gray-400 hover:text-white hover:bg-black/60 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 md:p-8 flex-1 grid grid-cols-1 md:grid-cols-3 gap-8 overflow-y-visible">
              {/* Left Column: Details & Process */}
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2 font-display">
                    Project Overview
                  </h4>
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                    {project.extendedDescription || project.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                    <div className="flex items-center gap-2 text-blue-400 font-display font-medium text-sm">
                      <CheckCircle2 className="w-4 h-4" />
                      Key Objectives
                    </div>
                    <ul className="text-xs text-gray-400 space-y-1.5 list-disc pl-4">
                      {project.objectives?.map((obj, i) => (
                        <li key={i}>{obj}</li>
                      )) || (
                        <>
                          <li>Responsive production layout</li>
                          <li>Optimized load times</li>
                          <li>Clean directory hierarchy</li>
                        </>
                      )}
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
                    <div className="flex items-center gap-2 text-purple-400 font-display font-medium text-sm">
                      <AlertCircle className="w-4 h-4" />
                      Engineering Hurdles
                    </div>
                    <ul className="text-xs text-gray-400 space-y-1.5 list-disc pl-4">
                      {project.challenges?.map((chal, i) => (
                        <li key={i}>{chal}</li>
                      )) || (
                        <>
                          <li>Managing state updates asynchronously</li>
                          <li>Optimizing layout shift vectors</li>
                          <li>Handling secure CORS headers</li>
                        </>
                      )}
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2 font-display">
                    Architecture & File Structure
                  </h4>
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/5 font-mono text-xs text-purple-300/80 space-y-1">
                    <div className="flex items-center gap-2 text-gray-400 mb-2 border-b border-white/5 pb-2">
                      <FileCode className="w-4 h-4 text-purple-400" />
                      <span>Workspace Structure</span>
                    </div>
                    {project.structure ? (
                      project.structure.map((line, idx) => (
                        <div key={idx} className="whitespace-pre">{line}</div>
                      ))
                    ) : (
                      <>
                        <div>📁 src/</div>
                        <div>  📁 components/</div>
                        <div>  📁 sections/</div>
                        <div>  📄 App.jsx</div>
                        <div>  📄 index.css</div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Sidebar / Meta */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 font-display">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs bg-white/5 border border-white/10 text-gray-300 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/5 pt-6 space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500 uppercase tracking-wide font-display">Timeline</span>
                    <span className="text-gray-300 font-mono">{project.timeline || '2024'}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500 uppercase tracking-wide font-display">Role</span>
                    <span className="text-gray-300 font-mono">Lead Developer</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500 uppercase tracking-wide font-display">Scale</span>
                    <span className="text-gray-300 font-mono">{project.scale || 'Production Ready'}</span>
                  </div>
                </div>

                <div className="border-t border-white/5 pt-6 flex flex-col gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-semibold transition-all shadow-[0_0_15px_rgba(139,92,246,0.2)] hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] cursor-pointer"
                  >
                    Launch Live Demo
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-semibold transition-all cursor-pointer"
                  >
                    View Repository
                    <Github className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
