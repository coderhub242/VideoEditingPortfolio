import { useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, X, Eye } from 'lucide-react';

const mockVideoData: Record<string, Array<{ id: string; title: string; client: string; thumbnail: string; videoUrl: string; embedUrl: string }>> = {
  'instagram-reels': [
    { id: 'ir1', title: 'Urban Streetwear', client: 'Nike', thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/370331493.sd.mp4?s=e17ef74549438d2fb0ac413346c2439a674e2d36&profile_id=164&oauth2_token_id=57447761', embedUrl: 'https://player.vimeo.com/video/370331493' },
    { id: 'ir2', title: 'Coffee Shop Vibe', client: 'Stumptown', thumbnail: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/494191375.sd.mp4?s=d0db584ad8d89e24021200fa4479e0f545ba772e&profile_id=164&oauth2_token_id=57447761', embedUrl: 'https://player.vimeo.com/video/494191375' },
    { id: 'ir3', title: 'Gym Motivation', client: 'Equinox', thumbnail: 'https://images.unsplash.com/photo-146947496502bc-65ce0538710f?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/454503254.sd.mp4?s=ad964430e7dfa7f8059aa70529ccda5e05a1bc68&profile_id=164&oauth2_token_id=57447761', embedUrl: 'https://player.vimeo.com/video/454503254' },
  ],
  'ads-commercials': [
    { id: 'ac1', title: 'Crypto Exchange App', client: 'Coinbase', thumbnail: 'https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/510850877.sd.mp4?s=d345af98ca6e204c3cf7b7f4337227eb09819779&profile_id=164&oauth2_token_id=57447761', embedUrl: 'https://drive.google.com/file/d/1XlU-uK8G7Q8g3p5n7vG7vG7_yG7_yG7/preview' },
    { id: 'ac2', title: 'Sustainable Fashion', client: 'Patagonia', thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/494244229.sd.mp4?s=12469a7ef204b684bc2796e676faedbc8804918f&profile_id=164&oauth2_token_id=57447761', embedUrl: 'https://player.vimeo.com/video/494244229' },
  ],
  'youtube-videos': [
    { id: 'yt1', title: '10 Days in Tokyo', client: 'Personal Vlog', thumbnail: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/517090025.sd.mp4?s=534b3e6c0c2a7144e5399ba64e15643a6d2f3dbf&profile_id=164&oauth2_token_id=57447761', embedUrl: 'https://player.vimeo.com/video/517090025' },
    { id: 'yt2', title: 'Why AI is Changing Everything', client: 'Tech Creator', thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/435674703.sd.mp4?s=9102efbe3ce57c8d23e593922d4f82631cf5d852&profile_id=164&oauth2_token_id=57447761', embedUrl: 'https://player.vimeo.com/video/435674703' },
  ],
  'talking-head': [
    { id: 'th1', title: 'Executive Interview', client: 'Forbes', thumbnail: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/343224727.sd.mp4?s=83f06c116c9053075aa33a681df7045b85ee428d&profile_id=164&oauth2_token_id=57447761', embedUrl: 'https://player.vimeo.com/video/343224727' },
  ],
  'podcast': [
    { id: 'p1', title: 'The Future of Web Design', client: 'Design Podcast', thumbnail: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/435674703.sd.mp4?s=9102efbe3ce57c8d23e593922d4f82631cf5d852&profile_id=164&oauth2_token_id=57447761', embedUrl: 'https://player.vimeo.com/video/435674703' },
  ],
  'motion-graphics-shorts': [
    { id: 'mgs1', title: 'Cyberpunk Typography', client: 'Personal', thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://player.vimeo.com/external/494244229.sd.mp4?s=12469a7ef204b684bc2796e676faedbc8804918f&profile_id=164&oauth2_token_id=57447761', embedUrl: 'https://player.vimeo.com/video/494244229' },
  ],
};

const categoryTitles: Record<string, string> = {
  'instagram-reels': 'Instagram Reels',
  'ads-commercials': 'Ads / Commercials',
  'youtube-videos': 'YouTube Videos',
  'talking-head': 'Talking Head Videos',
  'podcast': 'Podcast Visuals',
  'motion-graphics-shorts': 'Motion Graphics',
  'reels': 'All Reels',
  'long-videos': 'All Long Videos'
};

export default function CategoryPage() {
  const { subCategory } = useParams<{ subCategory: string }>();
  const [activeVideo, setActiveVideo] = useState<{ embedUrl: string; title: string } | null>(null);

  const normalizedCategory = subCategory || 'instagram-reels';
  
  // Aggregate data if it's 'reels' or 'long-videos' main category
  let videos = mockVideoData[normalizedCategory] || [];
  if (normalizedCategory === 'reels') {
    videos = [...mockVideoData['instagram-reels'], ...mockVideoData['ads-commercials'], ...mockVideoData['motion-graphics-shorts']];
  } else if (normalizedCategory === 'long-videos') {
    videos = [...mockVideoData['youtube-videos'], ...mockVideoData['talking-head'], ...mockVideoData['podcast']];
  }

  const title = categoryTitles[normalizedCategory] || 'Portfolio Videos';

  return (
    <div className="bg-zinc-950 text-white min-h-screen pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <Link to="/portfolio" className="inline-flex items-center text-zinc-400 hover:text-white mb-4 text-sm font-medium tracking-wide uppercase transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Portfolio
            </Link>
            <h1 className="text-4xl font-extrabold tracking-tight">{title}</h1>
          </div>
          <span className="text-zinc-500 font-mono text-sm mt-2 md:mt-0">{videos.length} Projects Total</span>
        </header>

        {videos.length === 0 ? (
          <div className="text-center py-24 text-zinc-500">
            <Play className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-xl">No projects found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => (
              <VideoCard key={video.id} video={video} onPlay={() => setActiveVideo({ embedUrl: video.embedUrl, title: video.title })} />
            ))}
          </div>
        )}
      </div>

      {/* Modal Video Player for standard Video or GDrive embeds */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div className="relative w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-zinc-800">
              <button 
                onClick={() => setActiveVideo(null)} 
                className="absolute top-4 right-4 z-10 p-2 bg-black/60 rounded-full hover:bg-zinc-800 text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="h-6 w-6" />
              </button>
              
              <iframe 
                src={`${activeVideo.embedUrl}?autoplay=1&title=0&byline=0&portrait=0`} 
                className="w-full h-full" 
                frameBorder="0" 
                allow="autoplay; fullscreen; picture-in-picture" 
                allowFullScreen
                title={activeVideo.title}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function VideoCard({ video, onPlay }: { video: any, onPlay: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);


  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Handle play error, usually autoplay block
      });
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-zinc-900 rounded-xl overflow-hidden border border-zinc-800 hover:border-purple-500 transition-all duration-300 group"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="aspect-video relative overflow-hidden bg-black cursor-pointer" onClick={onPlay}>
        <video 
          ref={videoRef}
          muted 
          loop 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <source src={video.videoUrl} type="video/mp4" />
        </video>
        <img src={video.thumbnail} alt={video.title} className="absolute inset-0 w-full h-full object-cover z-0 opacity-100 group-hover:opacity-0 transition-opacity duration-300" />
        
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
          <span className="p-4 bg-purple-600 rounded-full text-white transform scale-90 group-hover:scale-100 transition-all duration-300 shadow-lg">
            <Eye className="h-6 w-6" />
          </span>
        </div>
      </div>
      <div className="p-6">
        <span className="text-xs font-mono text-purple-400 tracking-wider uppercase mb-1 block">{video.client}</span>
        <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">{video.title}</h3>
      </div>
    </motion.div>
  );
}
