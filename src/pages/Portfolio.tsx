import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Film, Video, ArrowRight } from 'lucide-react';

const mainCategories = [
  {
    id: 'reels',
    title: 'Short Form / Reels',
    description: 'High-energy, fast-paced content for social media platforms.',
    icon: Film,
    color: 'from-purple-600 to-indigo-600',
    subCategories: [
      { id: 'instagram-reels', label: 'Instagram Reels', count: 12 },
      { id: 'ads-commercials', label: 'Ads/Commercials', count: 8 },
      { id: 'motion-graphics-shorts', label: 'Motion Graphics', count: 6 },
    ]
  },
  {
    id: 'long-videos',
    title: 'Long Form / YouTube',
    description: 'Documentaries, podcasts, and deep-dive cinematic experiences.',
    icon: Video,
    color: 'from-blue-600 to-cyan-600',
    subCategories: [
      { id: 'youtube-videos', label: 'YouTube Videos', count: 15 },
      { id: 'talking-head', label: 'Talking Head', count: 10 },
      { id: 'podcast', label: 'Podcast', count: 7 },
      { id: 'motion-graphics-long', label: 'Motion Graphics', count: 5 },
    ]
  }
];

export default function Portfolio() {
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
            My Portfolio
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          >
            Curated Visual Collection.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-zinc-400 max-w-2xl text-lg"
          >
            Browse through my curated projects, categorized by format and style. Find the perfect aesthetic for your next project.
          </motion.p>
        </header>

        <div className="space-y-16">
          {mainCategories.map((mainCat, index) => (
            <motion.section 
              key={mainCat.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 * index }}
              className="border border-zinc-900 rounded-2xl bg-zinc-900/40 p-8 md:p-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-8 border-b border-zinc-800 pb-8">
                <div className="md:col-span-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <mainCat.icon className="h-8 w-8 text-purple-500" />
                    <h2 className="text-3xl font-bold">{mainCat.title}</h2>
                  </div>
                  <p className="text-zinc-400 text-lg max-w-xl">{mainCat.description}</p>
                </div>
                <div className="md:col-span-4 flex justify-end">
                  <div className={`h-16 w-16 md:h-24 md:w-24 rounded-2xl bg-gradient-to-br ${mainCat.color} flex items-center justify-center opacity-70 blur-xl absolute -z-10`} />
                  <Link to={`/category/${mainCat.id}`} className="inline-flex items-center justify-center px-6 py-3 bg-white text-zinc-900 font-bold tracking-wider rounded-md uppercase text-sm hover:bg-purple-500 hover:text-white transition-all duration-300">
                    View All {mainCat.id === 'reels' ? 'Reels' : 'Videos'} <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mainCat.subCategories.map((sub) => (
                  <Link 
                    key={sub.id} 
                    to={`/category/${sub.id}`} 
                    className="p-6 bg-zinc-950 border border-zinc-800 hover:border-purple-500 rounded-xl transition-all duration-300 transform hover:-translate-y-2 group"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider">{sub.count} Projects</span>
                      <ArrowRight className="h-5 w-5 text-zinc-600 group-hover:text-purple-500 transform group-hover:translate-x-1 transition-all" />
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-500 transition-colors">{sub.label}</h3>
                  </Link>
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </div>
  );
}
