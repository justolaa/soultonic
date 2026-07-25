// src/pages/Home.jsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function Home() {
  const [sermons, setSermons] = useState([]);

  useEffect(() => {
    const fetchSermons = async () => {
      const { data, error } = await supabase
        .from('sermons')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(4);

      if (!error && data) {
        setSermons(data);
      }
    };
    fetchSermons();
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans">
      
      {/* SECTION 1: HERO (Page 1) */}
      <div 
        className="relative w-full h-[85vh] bg-cover bg-center flex items-center justify-center text-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-purple-950/65"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-white space-y-6">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Welcome <br /> To The Soul Tonic
          </h1>
          <p className="text-lg md:text-2xl font-light text-gray-200">
            A platform that empowers your spiritual lifestyle and walk with God
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <Link to="/about/meet-rev" className="bg-[#00c2e8] hover:bg-cyan-600 text-white font-bold px-8 py-3 text-xs tracking-widest uppercase transition-colors">
              ABOUT US
            </Link>
            <Link to="/sermons/soul-tonic" className="border-2 border-white text-white hover:bg-white hover:text-black font-bold px-8 py-3 text-xs tracking-widest uppercase transition-colors">
              SERMONS
            </Link>
          </div>
        </div>
      </div>

      {/* SECTION 2: ORANGE COUNTDOWN BAR (Page 1) */}
      <div className="bg-[#ffab36] py-8 text-white">
        <div className="max-w-4xl mx-auto flex justify-center items-center space-x-8 text-center">
          <div>
            <span className="text-3xl md:text-4xl font-light">375</span>
            <p className="text-[10px] tracking-widest uppercase">DAYS</p>
          </div>
          <span className="text-2xl font-light">|</span>
          <div>
            <span className="text-3xl md:text-4xl font-light">16</span>
            <p className="text-[10px] tracking-widest uppercase">HOURS</p>
          </div>
          <span className="text-2xl font-light">|</span>
          <div>
            <span className="text-3xl md:text-4xl font-light">10</span>
            <p className="text-[10px] tracking-widest uppercase">MINUTES</p>
          </div>
          <span className="text-2xl font-light">|</span>
          <div>
            <span className="text-3xl md:text-4xl font-light">33</span>
            <p className="text-[10px] tracking-widest uppercase">SECONDS</p>
          </div>
        </div>
      </div>

      {/* SECTION 3: WELCOME & NEW HERE (Page 2) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Silhouette Image */}
          <div className="h-[450px] overflow-hidden rounded shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000&auto=format&fit=crop" 
              alt="Community holding hands" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Text */}
          <div className="space-y-6">
            <span className="text-pink-600 font-bold text-sm tracking-wider uppercase">Welcome</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Loving God Is Loving Others & Serving the World
            </h2>
            <p className="text-gray-600 leading-relaxed text-sm">
              We love to be a blessing to you at THE SOULTONIC. Our heart and soul is to introduce and connect people who are hurting in the community with the living and powerful God.
            </p>

            {/* New Here Card */}
            <div className="pt-6 flex items-start space-x-4 border-t border-gray-100">
              <div className="text-pink-600 text-3xl">👤</div>
              <div>
                <h4 className="font-bold text-gray-900 text-base">New Here?</h4>
                <p className="text-xs text-gray-500 mt-1 mb-2">Tell us about yourself to begin your journey with connecting to our community.</p>
                <Link to="#" className="text-pink-600 font-bold text-xs hover:underline flex items-center gap-1">
                  Contact us ›
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4: CYAN MISSION BANNER (Page 2) */}
      <div className="bg-[#00c2e8] text-white py-16 text-center px-4">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight">
          Our mission is to ignite a passion to follow Jesus.
        </h2>
      </div>

      {/* SECTION 5: GOSPEL RESOURCES PINK CARD (Page 3) */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="bg-[#d91b80] rounded text-white p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-xl">
          <div className="flex justify-center">
            <img 
              src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=800&auto=format&fit=crop" 
              alt="Gospel resources" 
              className="rounded shadow-2xl h-64 object-cover"
            />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold">Get Gospel Resources</h3>
            <p className="text-pink-100 text-sm leading-relaxed">
              We're passionate about Jesus and leading others to worship Him! You can get varieties of materials/ resources that will help equip you and your family spiritually today.
            </p>
            <div className="pt-2">
              <Link to="#" className="inline-block bg-[#00c2e8] hover:bg-cyan-600 text-white font-bold px-8 py-3 text-xs tracking-widest uppercase transition-colors">
                SHOP NOW
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 6: LATEST SERMONS LIBRARY (Page 3) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mb-8">
          <span className="text-pink-600 font-bold text-xs uppercase tracking-widest">Latest Sermons</span>
          <h2 className="text-3xl font-bold text-gray-900 mt-1">From Our Library</h2>
        </div>

        {/* Sermons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {sermons.map((sermon) => (
            <div key={sermon.id} className="space-y-3">
              <h4 className="font-bold text-gray-900 text-base leading-snug hover:text-pink-600 transition-colors">
                <Link to={`/sermon/${sermon.id}`}>{sermon.title}</Link>
              </h4>
              <p className="text-xs text-gray-400">by olumo oluwatoyin / {sermon.views || 0} Views</p>
              <div 
                className="text-xs text-gray-600 line-clamp-3 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: sermon.content.replace(/&nbsp;/g, ' ') }}
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/sermons/soul-tonic" className="inline-block bg-[#00c2e8] hover:bg-cyan-600 text-white font-bold px-10 py-3 text-xs tracking-widest uppercase transition-colors">
            READ MORE
          </Link>
        </div>
      </div>

    </div>
  );
}