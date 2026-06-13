import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, ExternalLink, Github, Info, ShoppingBag, Landmark, Laptop } from 'lucide-react';
import ProjectModal from '../components/ProjectModal';

const projects = [
  {
    id: 1,
    title: "Amaravathi Naturo Tech",
    category: "Production Client Website",
    description: "A production-grade, highly responsive commercial business website built for Amaravathi Naturo Tech. Features complex layouts, customer contact hooks, and brand positioning.",
    extendedDescription: "Amaravathi Naturo Tech is a production client implementation focused on delivering custom full-stack solutions. Built to optimize organic outreach and present corporate offerings through a fast, modern UI, the platform has seen stable growth and robust customer conversion.",
    tags: ["MERN Stack", "React", "Tailwind CSS", "Node.js", "Express", "Vercel Hosting"],
    liveUrl: "https://amaravathinaturotech.com", // Example live demo
    githubUrl: "https://github.com/aettarisailu/amaravathi-naturo-tech",
    timeline: "Jan 2024 - Mar 2024",
    scale: "Production Release",
    icon: Landmark,
    accentColor: "from-blue-600 to-cyan-500",
    objectives: [
      "Deliver a fluid, mobile-first design with high PageSpeed audits",
      "Deploy custom form handling to capture customer inquires",
      "Integrate modular brand sections for rapid content scaling"
    ],
    challenges: [
      "Aligning strict grid hierarchies across older mobile viewports",
      "Setting up lightweight assets without compromising aesthetic rendering speeds"
    ],
    structure: [
      "📁 frontend/",
      "  📁 src/",
      "    📁 components/ (Header, Footer, FeatureGrid)",
      "    📁 pages/ (Home, Contact, Services)",
      "📄 server.js (Node Express API routing)",
      "📄 package.json"
    ]
  },
  {
    id: 2,
    title: "B-Organics E-Commerce",
    category: "Full Stack Web Application",
    description: "An enterprise-style organic goods store. Implements a responsive product catalog, reactive shopping cart engine, user sessions, and database dashboards.",
    extendedDescription: "B-Organics is a complete e-commerce pipeline created to handle commercial shopping requirements. Using Mongo databases, it dynamically stores catalog items, maps transaction requests, maintains persistent cart state, and utilizes Nodemailer notifications.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Nodemailer", "JSON Web Tokens"],
    liveUrl: "https://b-organics-ecommerce.vercel.app",
    githubUrl: "https://github.com/aettarisailu/b-organics-ecommerce",
    timeline: "Nov 2023 - Jan 2024",
    scale: "1000+ Users Tested",
    icon: ShoppingBag,
    accentColor: "from-purple-600 to-pink-500",
    objectives: [
      "Construct a secure JWT authentication and sessions scheme",
      "Build reactive product filter sliders and cart operations",
      "Deploy Nodemailer alerts to email operators when checkout finishes"
    ],
    challenges: [
      "Synchronizing server-side database counts with client reactive states",
      "Preventing unauthorized API manipulation of product entries"
    ],
    structure: [
      "📁 models/ (User.model, Product.model, Order.model)",
      "📁 routes/ (auth.routes, product.routes, order.routes)",
      "📁 controllers/ (authController, orderController)",
      "📁 client/ (React components, state handlers)",
      "📄 .env.production"
    ]
  },
  {
    id: 3,
    title: "NXOR Systems",
    category: "Brand & Portfolio Website",
    description: "An ultra-modern personal brand portfolio designed with glassmorphic cards, custom timelines, and interactive CSS meshes for NXOR Systems.",
    extendedDescription: "NXOR Systems is a high-performance personal branding and services presentation portfolio. It features modern micro-interactions, dark aesthetic UI patterns, and integrates email dispatching.",
    tags: ["MERN Stack", "React", "Framer Motion", "Nodemailer", "Tailwind CSS"],
    liveUrl: "https://nxorsystems.com",
    githubUrl: "https://github.com/aettarisailu/nxor-systems",
    timeline: "Sep 2023 - Oct 2023",
    scale: "Production Ready",
    icon: Laptop,
    accentColor: "from-indigo-600 to-purple-500",
    objectives: [
      "Develop hardware-accelerated scroll reveal transitions",
      "Design glassmorphic CSS widgets with glow indicators",
      "Construct direct email Dispatch API without intermediate relays"
    ],
    challenges: [
      "Optimizing Framer Motion paint overhead on mobile processors",
      "Formulating custom SMTP relays for zero-spam email delivery"
    ],
    structure: [
      "📁 src/",
      "  📁 components/ (FloatingCards, Timeline, Layout)",
      "  📁 assets/ (Gradients, SVG Vectors)",
      "📄 api/contact.js (SMTP Handler)",
      "📄 tailwind.config.js"
    ]
  }
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openDetails = (proj) => {
    setSelectedProject(proj);
    setModalOpen(true);
  };

  return (
    <section id="projects" className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      {/* Radial lights */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-sm font-mono text-purple-400 uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
            <LayoutGrid className="w-4 h-4" /> Selected Works
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold font-display text-white">
            Featured Projects
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-4" />
        </div>

        {/* Project Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => {
            const Icon = proj.icon;
            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group flex flex-col rounded-3xl glass-card border border-white/5 overflow-hidden glass-card-hover"
              >
                {/* Screenshot Placeholder Area */}
                <div className="relative h-48 bg-gradient-to-tr from-slate-900 via-zinc-950 to-slate-900 border-b border-white/5 flex items-center justify-center overflow-hidden">
                  {/* Decorative background grid */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />
                  
                  {/* Neon radial light */}
                  <div className={`absolute w-36 h-36 rounded-full bg-gradient-to-tr ${proj.accentColor} opacity-10 blur-2xl group-hover:opacity-25 transition-opacity duration-500`} />

                  {/* Geometric Mockup Representation */}
                  <div className="relative z-10 flex flex-col items-center justify-center text-center p-4">
                    <div className={`p-4 rounded-full bg-gradient-to-tr ${proj.accentColor} text-white mb-2 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                      Screenshot Placeholder
                    </span>
                    <span className="text-xs text-gray-400 font-sans mt-0.5">
                      Replace in: <code>src/assets/{proj.id === 1 ? 'naturo' : proj.id === 2 ? 'ecommerce' : 'nxor'}.png</code>
                    </span>
                  </div>

                  {/* Overlay buttons on hover */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => openDetails(proj)}
                      className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white transition-all cursor-pointer"
                      title="View Details"
                    >
                      <Info className="w-5 h-5" />
                    </button>
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-white transition-all"
                      title="Live Link"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <span className="text-[10px] font-mono text-purple-400 tracking-wider">
                      {proj.category}
                    </span>
                    <h4 className="text-xl font-bold font-display text-white group-hover:text-purple-300 transition-colors">
                      {proj.title}
                    </h4>
                    <p className="text-sm text-gray-400 leading-relaxed line-clamp-3">
                      {proj.description}
                    </p>
                  </div>

                  {/* Tech stack badges */}
                  <div className="mt-5 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/5 text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                      {proj.tags.length > 3 && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-white/5 text-gray-500">
                          +{proj.tags.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Bottom Action Grid */}
                    <div className="grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
                      <button
                        onClick={() => openDetails(proj)}
                        className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 hover:text-purple-200 border border-purple-500/20 text-xs font-semibold transition-all cursor-pointer"
                      >
                        <Info className="w-3.5 h-3.5" />
                        Details Specs
                      </button>
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold transition-all"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Repository
                      </a>
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Modal popup details */}
      <ProjectModal
        project={selectedProject}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
};

export default Projects;
