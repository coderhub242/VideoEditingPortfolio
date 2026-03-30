import { motion } from 'framer-motion';
import { Award, Briefcase, Film, CheckCircle } from 'lucide-react';

const skills = [
  { name: 'Video Editing', level: 95 },
  { name: 'Motion Graphics', level: 85 },
  { name: 'Sound Design', level: 90 },
  { name: 'Color Grading', level: 80 },
  { name: 'VFX', level: 70 },
  { name: 'Storytelling', level: 95 }
];

const tools = [
  { name: 'Adobe Premiere Pro', icon: Film, description: 'Industry-standard cutting and assembly' },
  { name: 'Adobe After Effects', icon: Award, description: 'Cinematic visual effects and animation' },
  { name: 'DaVinci Resolve', icon: Briefcase, description: 'Advanced color correction and grading' }
];

export default function About() {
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
            About Me
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          >
            The Editor Behind the Screen.
          </motion.h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 relative h-[500px] rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800"
          >
            <div className="absolute inset-0 flex items-center justify-center text-9xl font-bold text-zinc-800">
              ALEX
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 space-y-6"
          >
            <h2 className="text-3xl font-bold">Bringing Rhythm & Soul to Raw Footage.</h2>
            <p className="text-zinc-400 text-lg">
              I am a professional video editor and motion designer with 5+ years of experience crafting visual content for agencies, startups, and influencers worldwide.
            </p>
            <p className="text-zinc-400 text-lg">
              My philosophy is simple: edit for the emotion, not just the cut. Pacing, sound, and visual hierarchy are my weapons of choice to keep viewers hooked from the first frame to the last.
            </p>
            <p className="text-zinc-400 text-lg">
              Whether you need high-retention retention editing for YouTube, high-impact short-form content, or cinematic narrative features, I treat every frame like a canvas.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
          {/* Skills */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-2xl font-bold mb-8 flex items-center"><CheckCircle className="mr-2 text-purple-500" /> Core Skills</h2>
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-medium text-white">{skill.name}</span>
                    <span className="text-sm text-zinc-400 font-mono">{skill.level}%</span>
                  </div>
                  <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      className="h-full bg-purple-600 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          {/* Tools */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-8 flex items-center"><Award className="mr-2 text-purple-500" /> Tools & Arsenal</h2>
            <div className="space-y-6">
              {tools.map((tool) => (
                <div key={tool.name} className="flex p-6 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-purple-500 transition-all duration-300">
                  <div className="p-3 bg-purple-900/30 rounded-lg h-fit text-purple-500 mr-4">
                    <tool.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{tool.name}</h3>
                    <p className="text-zinc-400 text-sm">{tool.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}
