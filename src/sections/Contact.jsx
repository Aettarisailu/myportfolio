import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Send, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all input fields.');
      return;
    }

    setStatus('sending');

    try {
      // Direct call to Vercel Serverless Function or local Express server API endpoint
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        // Trigger celebratory confetti effect
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#3B82F6', '#8B5CF6', '#EC4899']
        });
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'There was an issue dispatching your request.');
      }
    } catch (error) {
      console.error('Submission error:', error);
      // Fallback message for static mock trials or offline states
      setStatus('error');
      setErrorMessage('Communication error. If you are hosting on static serverless platforms, configure the Express backend server or API routes.');
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/3 w-[450px] h-[450px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-sm font-mono text-purple-400 uppercase tracking-widest flex items-center justify-center gap-2 mb-2">
            <Mail className="w-4 h-4" /> Get In Touch
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold font-display text-white">
            Let's Start a Conversation
          </h3>
          <div className="w-16 h-[2px] bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Column: Social Links & Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h4 className="text-xl font-bold font-display text-white">
                Contact Information
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Whether you have an upcoming project, are looking to fill software engineering roles, or want to discuss technical systems support, reach out! I am open to job requests and freelance roles.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase block">Send an email</span>
                  <a href="mailto:nanisaiofficial5@gmail.com" className="text-sm font-medium text-white hover:text-blue-400 transition-colors">
                    nanisaiofficial5@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
                <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase block">Call / Text</span>
                  <a href="tel:+919948946658" className="text-sm font-medium text-white hover:text-purple-400 transition-colors">
                    +91 99489 46658
                  </a>
                </div>
              </div>
            </div>

            {/* Social Accounts Grid */}
            <div className="space-y-4">
              <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block">Social Networks</span>
              <div className="flex gap-4">
                <a
                  href="https://github.com/aettarisailu"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:border-white/20 transition-all shadow-md"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/aettarisailu/" // Linked-In representation
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-2xl bg-white/5 border border-white/5 text-gray-400 hover:text-white hover:border-white/20 transition-all shadow-md"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 md:p-8 rounded-3xl glass-card border border-white/5 relative overflow-hidden">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Dual fields for Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      disabled={status === 'sending'}
                      className="w-full bg-[#0A0A0A] border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(139,92,246,0.1)] transition-all disabled:opacity-50"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      disabled={status === 'sending'}
                      className="w-full bg-[#0A0A0A] border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(139,92,246,0.1)] transition-all disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                    Subject Heading
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Collaboration inquiry / Job Offer"
                    disabled={status === 'sending'}
                    className="w-full bg-[#0A0A0A] border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(139,92,246,0.1)] transition-all disabled:opacity-50"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-medium text-gray-400 uppercase tracking-wide">
                    Message Detail
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello Sailu, let's connect..."
                    disabled={status === 'sending'}
                    className="w-full bg-[#0A0A0A] border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(139,92,246,0.1)] transition-all resize-none disabled:opacity-50"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm transition-all shadow-[0_0_20px_rgba(139,92,246,0.2)] hover:shadow-[0_0_25px_rgba(139,92,246,0.3)] disabled:opacity-50 cursor-pointer"
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Dispatch Message
                    </>
                  )}
                </button>

                {/* Status Banners */}
                {status === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-400 text-xs mt-4"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Your email has been dispatched successfully! I will reach out soon.</span>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs mt-4"
                  >
                    <XCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </motion.div>
                )}

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
