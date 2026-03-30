import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Award, Film, Zap } from 'lucide-react';

const stats = [
  { id: 1, label: 'Projects Completed', value: '150+', icon: Film },
  { id: 2, label: 'Years of Experience', value: '5+', icon: Zap },
  { id: 3, label: 'Happy Clients', value: '80+', icon: Award },
];

const featuredReels = [
  { id: 'reel1', title: 'Urban Cinematic Reel', category: 'Instagram Reels', thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://drive.google.com/file/d/1hjDRyCJZIDGA-NrMpwQmvwGPdGmi7waw/view?usp=sharing' },
  { id: 'reel2', title: 'Fashion Lifestyle', category: 'Commercials', thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/494191375.sd.mp4?s=d0db584ad8d89e24021200fa4479e0f545ba772e&profile_id=164&oauth2_token_id=57447761' },
  { id: 'reel3', title: 'Travel Montage', category: 'Instagram Reels', thumbnail: 'https://images.unsplash.com/photo-146947496502bc-65ce0538710f?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/454503254.sd.mp4?s=ad964430e7dfa7f8059aa70529ccda5e05a1bc68&profile_id=164&oauth2_token_id=57447761' },
  { id: 'reel4', title: 'Product Promo', category: 'Ads/Commercials', thumbnail: 'https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/510850877.sd.mp4?s=d345af98ca6e204c3cf7b7f4337227eb09819779&profile_id=164&oauth2_token_id=57447761' }
];

const featuredLong = [
  { id: 'long1', title: 'Tech Review Talk', category: 'YouTube Videos', thumbnail: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/517090025.sd.mp4?s=534b3e6c0c2a7144e5399ba64e15643a6d2f3dbf&profile_id=164&oauth2_token_id=57447761' },
  { id: 'long2', title: 'Creative Documentary', category: 'Motion Graphics', thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/494244229.sd.mp4?s=12469a7ef204b684bc2796e676faedbc8804918f&profile_id=164&oauth2_token_id=57447761' },
  { id: 'long3', title: 'The Future of AI Podcast', category: 'Podcast', thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/435674703.sd.mp4?s=9102efbe3ce57c8d23e593922d4f82631cf5d852&profile_id=164&oauth2_token_id=57447761' },
  { id: 'long4', title: 'Behind the Scenes Movie', category: 'Talking Head', thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/343224727.sd.mp4?s=83f06c116c9053075aa33a681df7045b85ee428d&profile_id=164&oauth2_token_id=57447761' }
];

export default function Home() {
  return (
    <div className="bg-zinc-950 text-white min-h-screen">
      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover"
          >
            <source src="https://player.vimeo.com/external/370331493.sd.mp4?s=e17ef74549438d2fb0ac413346c2439a674e2d36&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
          </video>
        </div>

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-block text-purple-500 font-mono text-sm tracking-widest uppercase mb-4"
          >
            Professional Video Editor
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
          >
            Cinematic stories that <span className="text-purple-500">captivate</span> audiences.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-zinc-300 mb-8 max-w-2xl mx-auto"
          >
            I edit visually stunning, high-retention content for creators, brands, and filmmakers.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link to="/portfolio" className="inline-flex items-center justify-center px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-md tracking-wider uppercase text-sm transition-all duration-300 transform hover:scale-105 shadow-[0_0_15px_rgba(147,51,234,0.5)]">
              View Work <Play className="ml-2 h-4 w-4" />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-transparent border border-zinc-700 hover:border-white text-white font-medium rounded-md tracking-wider uppercase text-sm transition-all duration-300">
              Hire Me
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 px-4 max-w-5xl mx-auto border-b border-zinc-900">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7">
            <h2 className="text-3xl font-bold mb-6">Hello, I'm Alex.</h2>
            <p className="text-zinc-400 text-lg mb-4">
              I am a digital artisan specializing in modern film editing and visual storytelling. With an eye for rhythm and an obsession with detail, I transform raw footage into emotional, engaging, and cinematic masterpieces.
            </p>
            <p className="text-zinc-400 text-lg">
              Whether it's a 30-second commercial or a 30-minute documentary, my goal is always to amplify your narrative through dynamic pacing, sound design, and color grading.
            </p>
          </div>
          <div className="md:col-span-5 relative">
            <div className="aspect-square bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 flex items-center justify-center group">
              <span className="text-zinc-700 text-9xl font-bold group-hover:text-purple-500 transition-colors">VC</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-zinc-900 border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat) => (
            <div key={stat.id} className="flex items-center space-x-4 p-8 bg-zinc-950 rounded-xl border border-zinc-800 hover:border-purple-500 transition-all duration-300">
              <div className="p-4 bg-purple-900/30 rounded-lg text-purple-500">
                <stat.icon className="h-8 w-8" />
              </div>
              <div>
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-zinc-400 text-sm tracking-wide uppercase">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Reels (Vertical Shorts/TikToks/IG style grid) */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
          <div>
            <span className="text-purple-500 text-sm font-mono tracking-widest uppercase mb-2 block">Short Form</span>
            <h2 className="text-3xl md:text-4xl font-bold">Featured Reels</h2>
          </div>
          <Link to="/portfolio" className="text-purple-400 hover:text-purple-300 text-sm flex items-center group mt-4 md:mt-0">
            Browse all Reels <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredReels.map((reel) => (
            <div key={reel.id} className="relative group rounded-xl overflow-hidden border border-zinc-800 aspect-[9/16] bg-zinc-900 h-[450px]">
              <video 
                autoPlay 
                muted 
                loop 
                playsInline 
                className="absolute inset-0 w-full h-full object-cover z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <source src={reel.videoUrl} type="video/mp4" />
              </video>
              <img src={reel.thumbnail} alt={reel.title} className="absolute inset-0 w-full h-full object-cover z-0 opacity-100 group-hover:opacity-0 transition-opacity duration-500" />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 group-hover:via-black/40 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                <span className="text-xs font-mono text-purple-400 tracking-wider uppercase">{reel.category}</span>
                <h3 className="text-lg font-bold text-white mt-1">{reel.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Long Form (YouTube/Documentary style grid) */}
      <section className="py-24 px-4 max-w-7xl mx-auto border-t border-zinc-900">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
          <div>
            <span className="text-purple-500 text-sm font-mono tracking-widest uppercase mb-2 block">Long Form</span>
            <h2 className="text-3xl md:text-4xl font-bold">Featured Long Videos</h2>
          </div>
          <Link to="/portfolio" className="text-purple-400 hover:text-purple-300 text-sm flex items-center group mt-4 md:mt-0">
            Browse all Videos <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredLong.map((video) => (
            <div key={video.id} className="relative group rounded-xl overflow-hidden border border-zinc-800 aspect-video bg-zinc-900">
              <video 
                autoPlay 
                muted 
                loop 
                playsInline 
                className="absolute inset-0 w-full h-full object-cover z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <source src={video.videoUrl} type="video/mp4" />
              </video>
              <img src={video.thumbnail} alt={video.title} className="absolute inset-0 w-full h-full object-cover z-0 opacity-100 group-hover:opacity-0 transition-opacity duration-500" />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 group-hover:via-black/40 transition-all duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                <span className="text-xs font-mono text-purple-400 tracking-wider uppercase">{video.category}</span>
                <h3 className="text-xl font-bold text-white mt-1">{video.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-24 px-4 text-center bg-zinc-900">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">Ready to make something <span className="text-purple-500">epic</span>?</h2>
          <p className="text-xl text-zinc-400 mb-10">
            Let's collaborate on your next project. Drop me a message and tell me about your vision.
          </p>
          <Link to="/contact" className="inline-flex items-center justify-center px-10 py-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-md tracking-wider uppercase text-sm transition-all duration-300 transform hover:scale-105 shadow-[0_0_15px_rgba(147,51,234,0.5)]">
            Start a Project <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
