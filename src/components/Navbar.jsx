// src/components/Navbar.jsx
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-100 relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
         {/* Logo Area */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center">
              {/* Pointing to the logo in your public folder */}
              <img src="/soultonic-logo.png" alt="The Soul Tonic" className="h-16 object-contain" />
            </Link>
            <span className="text-gray-400 italic text-sm border-l border-gray-300 pl-4 hidden md:block">
              With Rev. Toyin Olumo
            </span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-bold text-black tracking-wide">
            
            {/* About Us Dropdown */}
            <div className="relative group cursor-pointer py-10">
              <span className="hover:text-cyan-500 transition-colors">ABOUT US ▾</span>
              
              <div className="absolute top-[100%] left-0 w-56 bg-white border-t-2 border-pink-600 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link to="/about/meet-rev" className="block px-6 py-4 text-xs hover:bg-gray-50 text-pink-600 font-bold uppercase">
                  MEET REV. TOYIN OLUMO
                </Link>
                <Link to="/about/gallery" className="block px-6 py-4 text-xs hover:bg-gray-50 text-gray-800 font-bold uppercase">
                  GALLERY
                </Link>
              </div>
            </div>

            {/* Sermons - Complex Dropdown */}
            <div className="relative group cursor-pointer py-10">
              <span className="text-pink-600 hover:text-cyan-500 transition-colors">SERMONS ▾</span>
              
              {/* First Dropdown level */}
              <div className="absolute top-[100%] left-0 w-48 bg-white border-t-2 border-pink-600 shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link to="#" className="block px-6 py-4 text-xs hover:bg-gray-50">WATCH LIVE</Link>
                
                {/* Nested Dropdown for Sermons */}
                <div className="relative group/nested">
                  <div className="flex justify-between items-center px-6 py-4 text-xs hover:bg-gray-50 cursor-pointer">
                    <span>SERMONS</span>
                    <span>›</span>
                  </div>
                  
                  {/* Second Dropdown level */}
                  <div className="absolute top-0 left-[100%] w-56 bg-[#f4f4f4] shadow-lg opacity-0 invisible group-hover/nested:opacity-100 group-hover/nested:visible transition-all duration-300">
                    <Link to="/sermons/soul-tonic" className="block px-6 py-4 text-xs hover:bg-gray-200">THE SOUL TONIC</Link>
                    <Link to="/sermons/soul-care" className="block px-6 py-4 text-xs hover:bg-gray-200">THE SOUL CARE</Link>
                    <Link to="/sermons/prophetic-prayers" className="block px-6 py-4 text-xs hover:bg-gray-200">THE PROPHETIC PRAYERS</Link>
                  </div>
                </div>
              </div>
            </div>

            <Link to="#" className="hover:text-cyan-500 transition-colors py-10">EVENTS</Link>
            <Link to="#" className="hover:text-cyan-500 transition-colors py-10">SHOP</Link>
            
            {/* Contacts */}
            <div className="relative group cursor-pointer py-10">
              <span className="hover:text-cyan-500 transition-colors">CONTACTS ▾</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="bg-[#14b8a6] hover:bg-teal-600 text-white px-8 py-3 text-xs font-bold tracking-widest transition-colors">
              GIVE
            </button>
            <button className="text-black hover:text-cyan-500 px-4 py-3 text-xs font-bold tracking-widest transition-colors">
              SUBSCRIBE
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}