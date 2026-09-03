// src/pages/SingleSermon.jsx
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import DOMPurify from 'dompurify'; 

export default function SingleSermon() {
  const { id } = useParams();
  const [sermon, setSermon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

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

  // 1-Click Native Share or Copy
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: sermon.title,
          text: `Read today's message: "${sermon.title}" - The Soul Tonic`,
          url: window.location.href,
        });
      } catch (err) {
        console.log("Share dismissed");
      }
    } else {
      handleCopyLink();
    }
  };

  // Copy Link with Feedback
  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // WhatsApp Direct Link
  const whatsappUrl = sermon 
    ? `https://api.whatsapp.com/send?text=${encodeURIComponent(`*${sermon.title}*\nRead the full devotional: ${window.location.href}`)}`
    : '#';

  if (loading) return <div className="min-h-screen flex items-center justify-center text-pink-600 text-xl font-bold">Loading message...</div>;
  if (!sermon) return <div className="min-h-screen flex items-center justify-center text-xl">Sermon not found.</div>;

  const cleanHtml = sermon.content.replace(/&nbsp;/g, ' ');
  const sanitizedContent = DOMPurify.sanitize(cleanHtml);

  return (
    <div className="bg-gray-100 min-h-screen py-6 md:py-10 px-4 sm:px-6 lg:px-8 font-sans">
      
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
          
          <h1 className="text-3xl md:text-5xl font-serif text-gray-900 mb-4 leading-tight">
            {sermon.title}
          </h1>

          {/* Metadata */}
          <div className="text-sm text-gray-500 mb-6 pb-4 border-b border-gray-100 flex flex-wrap justify-between items-center gap-2">
            <div>
              Posted by <span className="text-pink-600 font-medium">thesoultonic</span> / in <span className="text-pink-600 font-medium">Sermons, {sermon.series_category}</span> / Views {sermon.views + 1}
            </div>
          </div>

          {/* STYLISH SHARE TOOLBAR */}
          <div className="bg-gray-50 border border-gray-200 p-4 rounded-lg mb-8 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs uppercase tracking-wider font-bold text-gray-600 flex items-center gap-1">
              📤 Share this message:
            </span>
            <div className="flex flex-wrap items-center gap-2">
              
              {/* WhatsApp Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#1ebd5a] text-white px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-transform hover:scale-105"
              >
                <span>💬 WhatsApp</span>
              </a>

              {/* Native Mobile Share */}
              <button
                onClick={handleNativeShare}
                className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-transform hover:scale-105"
              >
                <span>🔗 Share / Send</span>
              </button>

              {/* Copy Link Button */}
              <button
                onClick={handleCopyLink}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
              >
                {copied ? '✅ Link Copied!' : '📋 Copy Link'}
              </button>
            </div>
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

          {/* Bottom Share Reminder for the Reader */}
          <div className="mt-12 pt-8 border-t border-gray-200 text-center">
            <p className="text-gray-600 text-sm mb-4">Did this sermon bless you? Share it with a friend or family member.</p>
            <button
              onClick={handleNativeShare}
              className="bg-[#00c2e8] hover:bg-cyan-600 text-white px-8 py-2.5 rounded text-xs font-bold tracking-widest uppercase transition-colors"
            >
              Share Sermon
            </button>
          </div>

        </div>

      </div>

      {/* Floating Back to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className="fixed bottom-6 right-6 bg-pink-600 hover:bg-pink-700 text-white w-11 h-11 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-110 z-50 font-bold text-lg"
      >
        ↑
      </button>

    </div>
  );
}