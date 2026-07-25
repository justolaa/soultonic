// src/pages/SermonsList.jsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';

// This matches the URL from the Navbar to the exact text in our Database
const categoryMap = {
  'soul-tonic': 'The Soul Tonic',
  'soul-care': 'The Soul Care',
  'prophetic-prayers': 'The Prophetic Prayers'
};

export default function SermonsList() {
  const { seriesId } = useParams(); // Gets 'soul-tonic', 'soul-care', etc. from the URL
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);

  const dbCategory = categoryMap[seriesId];

  useEffect(() => {
    const fetchSermons = async () => {
      setLoading(true);
      // Fetch only the sermons that match the category being viewed
      const { data, error } = await supabase
        .from('sermons')
        .select('*')
        .eq('series_category', dbCategory)
        .order('created_at', { ascending: false }); // Newest first

      if (error) {
        console.error("Error fetching sermons:", error);
      } else {
        setSermons(data);
      }
      setLoading(false);
    };

    if (dbCategory) {
      fetchSermons();
    }
  }, [dbCategory]);

  // If someone types a random URL like /sermons/blahblah
  if (!dbCategory) {
    return <div className="min-h-[60vh] flex items-center justify-center text-xl">Category not found.</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-pink-600 mb-4">{dbCategory}</h1>
          <div className="w-24 h-1 bg-cyan-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Browse the latest messages and teachings in the {dbCategory} series.
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center text-pink-600 font-bold text-xl">Loading sermons...</div>
        ) : (
          /* Sermon Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {sermons.length === 0 ? (
              <p className="col-span-full text-center text-gray-500">No sermons published in this series yet.</p>
            ) : (
              sermons.map((sermon) => (
                <div key={sermon.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
                  {/* Thumbnail */}
                  <div className="h-56 w-full overflow-hidden">
                                  <img 
                                  src={sermon.thumbnail_url} 
                                  alt={sermon.title} 
                                  onError={(e) => { 
                                    e.target.onerror = null; // Prevents infinite loops
                                    e.target.src = `https://picsum.photos/seed/${sermon.id}/800/600`; 
                                  }} 
                                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                />
                  </div>
                  
                  {/* Content Info */}
                  <div className="p-6 flex-grow flex flex-col">
                    <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">
                      {new Date(sermon.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{sermon.title}</h3>
                    
                    {sermon.scripture_text && (
                      <p className="text-sm text-cyan-600 font-semibold mb-4 italic">
                        {sermon.scripture_text}
                      </p>
                    )}
                    
                    {/* A spacer to push the button to the bottom */}
                    <div className="flex-grow"></div> 

                    {/* We will build this single-sermon route next! */}
                    <Link 
                      to={`/sermon/${sermon.id}`}
                      className="mt-6 inline-block w-full text-center py-2 px-4 border-2 border-pink-600 text-pink-600 font-bold rounded hover:bg-pink-600 hover:text-white transition-colors"
                    >
                      READ SERMON
                    </Link>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}