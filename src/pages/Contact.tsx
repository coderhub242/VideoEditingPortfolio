import { motion } from 'framer-motion';
import { Mail, MapPin, Film } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
  };

  return (
    <div className="bg-zinc-950 text-white min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-purple-500 font-mono text-sm tracking-widest uppercase mb-2 block"
          >
            Get In Touch
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          >
            Let's Make Magic Happen.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-zinc-400 max-w-2xl text-lg"
          >
            Ready to start a new project or collaborate? Drop me a message and I'll respond within 24 hours.
          </motion.p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 space-y-8"
          >
            <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-purple-500 transition-all duration-300">
              <h2 className="text-2xl font-bold mb-6">Contact Info</h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-purple-900/30 rounded-lg text-purple-500">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 uppercase tracking-wider block">Email</span>
                    <span className="text-white text-base">hello@vantagecuts.com</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-purple-900/30 rounded-lg text-purple-500">
                    <Film className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 uppercase tracking-wider block">Socials</span>
                    <span className="text-white text-base">@vantagecuts</span>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-purple-900/30 rounded-lg text-purple-500">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs text-zinc-500 uppercase tracking-wider block">Location</span>
                    <span className="text-white text-base">Remote Worldwide</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-purple-500 transition-all duration-300">
              <h2 className="text-2xl font-bold mb-6">Availability</h2>
              <p className="text-zinc-400">
                Currently accepting new clients for April 2026. Send me your timeline and brief!
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 bg-zinc-900 border border-zinc-800 rounded-2xl p-8 md:p-12"
          >
            <h2 className="text-2xl font-bold mb-8">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="text-sm font-medium text-zinc-400 block mb-2 uppercase tracking-wider">Your Name</label>
                  <input type="text" id="name" required className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-md text-white focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div>
                  <label htmlFor="email" className="text-sm font-medium text-zinc-400 block mb-2 uppercase tracking-wider">Your Email</label>
                  <input type="email" id="email" required className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-md text-white focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>

              <div>
                <label htmlFor="project" className="text-sm font-medium text-zinc-400 block mb-2 uppercase tracking-wider">Project Type</label>
                <select id="project" className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-md text-white focus:outline-none focus:border-purple-500 transition-colors">
                  <option value="reels">Short Form / Reels</option>
                  <option value="commercials">Ads & Commercials</option>
                  <option value="youtube">YouTube / Long Form</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="text-sm font-medium text-zinc-400 block mb-2 uppercase tracking-wider">Project Details</label>
                <textarea id="message" rows={6} required className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-md text-white focus:outline-none focus:border-purple-500 transition-colors resize-none"></textarea>
              </div>

              <button type="submit" className="inline-flex items-center justify-center px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-md tracking-wider uppercase text-sm transition-all duration-300 transform hover:scale-105 shadow-[0_0_15px_rgba(147,51,234,0.5)] w-full">
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
