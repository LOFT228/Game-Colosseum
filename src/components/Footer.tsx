import { Link } from 'react-router-dom';
import { Twitter, MessageCircle } from 'lucide-react';

export function Footer({ className = '' }: { className?: string }) {
  return (
    <footer className={`w-full border-t border-white/10 bg-black/40 backdrop-blur-sm ${className}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          {/* Left: Copyright */}
          <div className="text-gray-400 text-sm order-1 md:order-1">
            © {new Date().getFullYear()} GameColosseum. All rights reserved.
          </div>

          {/* Center: Links */}
          <div className="flex items-center gap-6 order-2 md:order-2">
            <Link
              to="/privacy"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              Terms & Conditions
            </Link>
          </div>

          {/* Right: Social Links */}
          <div className="flex items-center gap-4 order-3 md:order-3 justify-center md:justify-end">
            <a
              href="https://x.com/gamecolosseums"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://discord.gg/D8fMWGSwv4"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
              aria-label="Discord"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

