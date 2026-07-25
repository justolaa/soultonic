// src/pages/Gallery.jsx
import { Link } from 'react-router-dom';

export default function Gallery() {
  return (
    <div className="bg-white min-h-screen font-sans">
      
      {/* Hero Banner matching screenshot */}
      <div 
        className="relative w-full h-[45vh] bg-cover bg-center flex items-center justify-center text-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-white space-y-3">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">Masonry Gallery</h1>
          <p className="text-sm text-gray-300">
            <Link to="/" className="hover:text-pink-400">Home</Link> / Masonry Gallery
          </p>
        </div>
      </div>

      {/* Gallery Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-gray-500">
        <p className="text-lg">No photos uploaded to the gallery yet.</p>
      </div>

    </div>
  );
}