// src/components/Footer.jsx
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-100 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Left Column: Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <img src="/logo.png" alt="The Soul Tonic" className="h-16 object-contain" />
            </Link>
            <p className="text-gray-600 text-sm max-w-sm leading-relaxed">
              We welcome visitors to <span className="font-bold">The SoulTonic</span> Platform where we reach out to those who are hurting in the community.
            </p>
            <div className="pt-2 text-sm text-gray-700 font-medium">
              <p>Email: <a href="mailto:info@thesoultonic.org" className="text-pink-600 hover:underline">info@thesoultonic.org</a></p>
            </div>
          </div>

          {/* Right Column: Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">QuicK Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="#" className="text-pink-600 hover:underline">About Us</Link></li>
              <li><Link to="#" className="text-pink-600 hover:underline">Watch</Link></li>
              <li><Link to="#" className="text-pink-600 hover:underline">Events</Link></li>
              <li><Link to="#" className="text-pink-600 hover:underline">Shop</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#1e1e1e] text-white text-xs py-4 px-4 text-center">
        <p>
          The Soultonic © {new Date().getFullYear()} All Rights Reserved <span className="text-pink-500 ml-1">Designed by Primastech Innovation</span>
        </p>
      </div>
    </footer>
  );
}