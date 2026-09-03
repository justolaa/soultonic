// src/components/Navbar.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mobileSermonsOpen, setMobileSermonsOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  // Close mobile menu when navigating
  const handleNavClick = () => {
    setIsMobileOpen(false);
    setMobileSermonsOpen(false);
    setMobileAboutOpen(false);
  };

  return (
    <nav className="w-full bg-white border-b border-gray-100 relative z-50 font-sans shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 md:h-24">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link to="/" onClick={handleNavClick} className="flex items-center">
              <img src="/soultonic-logo.png" alt="The Soul Tonic" className="h-12 md:h-16 object-contain" />
            </Link>
            <span className="text-gray-400 italic text-xs md:text-sm border-l border-gray-300 pl-3 hidden sm:block">
              With Rev. Toyin Olumo
            </span>
          </div>

          {/* DESKTOP Navigation Links (Hidden on Mobile) */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8 text-sm font-bold text-gray-800 tracking-wide">
            
            {/* About Us Desktop Dropdown */}
            <div className="relative group cursor-pointer py-8">
              <span className="hover:text-cyan-500 transition-colors flex items-center gap-1">
                ABOUT US <span className="text-xs">▾</span>
              </span>
              <div className="absolute top-[100%] left-0 w-56 bg-white border-t-2 border-pink-600 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link to="/about/meet-rev" className="block px-6 py-4 text-xs hover:bg-gray-50 text-pink-600 font-bold uppercase">
                  MEET REV. TOYIN OLUMO
                </Link>
                <Link to="/about/gallery" className="block px-6 py-4 text-xs hover:bg-gray-50 text-gray-800 font-bold uppercase">
                  GALLERY
                </Link>
              </div>
            </div>

            {/* Sermons Desktop Dropdown */}
            <div className="relative group cursor-pointer py-8">
              <span className="text-pink-600 hover:text-cyan-500 transition-colors flex items-center gap-1">
                SERMONS <span className="text-xs">▾</span>
              </span>
              <div className="absolute top-[100%] left-0 w-64 bg-white border-t-2 border-pink-600 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <Link to="/sermons/soul-tonic" className="block px-6 py-3.5 text-xs hover:bg-gray-50 font-bold text-gray-700">
                  THE SOUL TONIC
                </Link>
                <Link to="/sermons/soul-care" className="block px-6 py-3.5 text-xs hover:bg-gray-50 font-bold text-gray-700">
                  THE SOUL CARE
                </Link>
                <Link to="/sermons/prophetic-prayers" className="block px-6 py-3.5 text-xs hover:bg-gray-50 font-bold text-gray-700">
                  THE PROPHETIC PRAYERS
                </Link>
              </div>
            </div>

            <Link to="#" className="hover:text-cyan-500 transition-colors">EVENTS</Link>
            <Link to="#" className="hover:text-cyan-500 transition-colors">SHOP</Link>
            <Link to="#" className="hover:text-cyan-500 transition-colors">CONTACTS</Link>
          </div>

          {/* Action Buttons (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="bg-[#00c2e8] hover:bg-cyan-600 text-white px-7 py-2.5 text-xs font-bold tracking-widest transition-colors rounded">
              GIVE
            </button>
          </div>

          {/* MOBILE Hamburger Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="text-gray-700 hover:text-pink-600 focus:outline-none p-2"
              aria-label="Toggle Menu"
            >
              {isMobileOpen ? (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE Navigation Drawer */}
      {isMobileOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-6 pt-4 pb-8 space-y-4 shadow-xl">
          
          {/* Mobile About Us Accordion */}
          <div className="border-b border-gray-100 pb-3">
            <button
              onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
              className="flex justify-between items-center w-full text-left font-bold text-gray-800 text-base"
            >
              <span>ABOUT US</span>
              <span className="text-pink-600">{mobileAboutOpen ? '▲' : '▼'}</span>
            </button>
            {mobileAboutOpen && (
              <div className="pl-4 mt-2 space-y-2 pt-2 border-l-2 border-pink-600">
                <Link to="/about/meet-rev" onClick={handleNavClick} className="block text-sm text-pink-600 font-bold py-1">
                  MEET REV. TOYIN OLUMO
                </Link>
                <Link to="/about/gallery" onClick={handleNavClick} className="block text-sm text-gray-700 py-1">
                  GALLERY
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Sermons Accordion */}
          <div className="border-b border-gray-100 pb-3">
            <button
              onClick={() => setMobileSermonsOpen(!mobileSermonsOpen)}
              className="flex justify-between items-center w-full text-left font-bold text-pink-600 text-base"
            >
              <span>SERMONS</span>
              <span>{mobileSermonsOpen ? '▲' : '▼'}</span>
            </button>
            {mobileSermonsOpen && (
              <div className="pl-4 mt-2 space-y-2 pt-2 border-l-2 border-pink-600">
                <Link to="/sermons/soul-tonic" onClick={handleNavClick} className="block text-sm text-gray-700 py-1">
                  THE SOUL TONIC
                </Link>
                <Link to="/sermons/soul-care" onClick={handleNavClick} className="block text-sm text-gray-700 py-1">
                  THE SOUL CARE
                </Link>
                <Link to="/sermons/prophetic-prayers" onClick={handleNavClick} className="block text-sm text-gray-700 py-1">
                  THE PROPHETIC PRAYERS
                </Link>
              </div>
            )}
          </div>

          <Link to="#" onClick={handleNavClick} className="block font-bold text-gray-800 text-base border-b border-gray-100 pb-3">
            EVENTS
          </Link>
          <Link to="#" onClick={handleNavClick} className="block font-bold text-gray-800 text-base border-b border-gray-100 pb-3">
            SHOP
          </Link>
          <Link to="#" onClick={handleNavClick} className="block font-bold text-gray-800 text-base border-b border-gray-100 pb-3">
            CONTACTS
          </Link>

          <div className="pt-2">
            <button className="w-full bg-[#00c2e8] hover:bg-cyan-600 text-white py-3 text-xs font-bold tracking-widest uppercase rounded">
              GIVE
            </button>
          </div>

        </div>
      )}
    </nav>
  );
}