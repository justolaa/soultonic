// src/pages/SingleSermon.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import DOMPurify from 'dompurify'; 

export default function SingleSermon() {
  const { id } = useParams();
  const [sermon, setSermon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAndViewSermon = async () => {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('sermons')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        console.error("Error fetching sermon:", error);
      } else {
        setSermon(data);
        await supabase.rpc('increment_view_count', { sermon_id: id });
      }
      setLoading(false);
    };

    if (id) fetchAndViewSermon();
  }, [id]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-pink-600 text-xl font-bold">Loading message...</div>;
  }

  if (!sermon) {
    return <div className="min-h-screen flex items-center justify-center text-xl">Sermon not found.</div>;
  }

  // 1. Replace non-breaking spaces (&nbsp;) with normal spaces
  const cleanHtml = sermon.content.replace(/&nbsp;/g, ' ');
  // 2. Sanitize HTML for security
  const sanitizedContent = DOMPurify.sanitize(cleanHtml);

  return (
    <div className="bg-gray-100 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      
      {/* Centered Main Card Container */}
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border-t-4 border-pink-600">
        
        {/* Banner Image */}
        <div className="w-full h-64 md:h-96 overflow-hidden bg-gray-200">
          <img 
  src={sermon.thumbnail_url} 
  alt={sermon.title} 
  onError={(e) => { 
    e.target.onerror = null; 
    e.target.src = `https://picsum.photos/seed/${sermon.id}/800/600`; 
  }} 
  className="w-full h-full object-cover object-center"
/>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-12">
          
          {/* Title */}
          <h1 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4 leading-tight">
            {sermon.title}
          </h1>

          {/* Metadata */}
          <div className="text-sm text-gray-500 mb-8 pb-4 border-b border-gray-200">
            Posted by <span className="text-pink-600 font-medium">thesoultonic</span> / in <span className="text-pink-600 font-medium">Sermons, {sermon.series_category}</span> / Views {sermon.views + 1}
          </div>

          {/* Scripture Box */}
          {sermon.scripture_text && (
            <div className="bg-pink-50 border-l-4 border-pink-600 p-4 mb-8 text-pink-900 font-serif italic text-lg rounded-r">
              {sermon.scripture_text}
            </div>
          )}

          {/* Cleaned Rich Text Body */}
          <div 
            className="w-full max-w-full text-gray-700 leading-relaxed space-y-4 text-lg font-sans [&>p]:mb-4 [&>p]:max-w-full"
            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
          />
        </div>

      </div>

      {/* Floating Back to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="fixed bottom-8 right-8 bg-pink-600 hover:bg-pink-700 text-white w-12 h-12 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 z-50 font-bold text-xl"
      >
        ↑
      </button>

    </div>
  );
}