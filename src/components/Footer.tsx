import { Link } from 'react-router-dom';
import { Film, Video, Globe, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-bold tracking-wider text-white">VANTAGE<span className="text-purple-500">CUTS</span></Link>
            <p className="mt-4 text-zinc-400 max-w-sm">
              Cinematic video editing and motion graphics. Let's bring your visual stories to life with precision and rhythm.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Navigate</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-zinc-400 hover:text-white transition-colors text-sm">Home</Link></li>
              <li><Link to="/portfolio" className="text-zinc-400 hover:text-white transition-colors text-sm">Portfolio</Link></li>
              <li><Link to="/about" className="text-zinc-400 hover:text-white transition-colors text-sm">About</Link></li>
              <li><Link to="/contact" className="text-zinc-400 hover:text-white transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-purple-500 transition-colors">
                <Film className="h-5 w-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-purple-500 transition-colors">
                <Video className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-purple-500 transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="mailto:hello@vantagecuts.com" className="text-zinc-400 hover:text-purple-500 transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-zinc-500">&copy; {currentYear} Vantage Cuts. All rights reserved.</p>
          <p className="text-sm text-zinc-500 mt-2 md:mt-0">Designed for cinematic impact.</p>
        </div>
      </div>
    </footer>
  );
}
