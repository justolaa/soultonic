// src/pages/AdminDashboard.jsx
import { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('The Soul Tonic');
  const [scripture, setScripture] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  
  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        navigate('/admin-login');
      } else {
        setLoading(false);
      }
    };
    checkSession();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  // Automated Thumbnail Logic
  const getDefaultThumbnail = (selectedCategory) => {
    switch (selectedCategory) {
      case 'The Soul Care':
        return 'https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?q=80&w=1000&auto=format&fit=crop'; // Peaceful nature
      case 'The Prophetic Prayers':
        return 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=1000&auto=format&fit=crop'; // Dynamic / Sunset
      case 'The Soul Tonic':
      default:
        return 'https://images.unsplash.com/photo-1490730141151-2481081a9eb3?q=80&w=1000&auto=format&fit=crop'; // Uplifting sky/morning
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage({ text: '', type: '' });

    // Determine the final thumbnail (user inputted or auto-generated)
    const finalThumbnail = thumbnailUrl.trim() !== '' 
      ? thumbnailUrl 
      : getDefaultThumbnail(category);

    // Insert into Supabase
    const { data, error } = await supabase
      .from('sermons')
      .insert([
        { 
          title, 
          content, 
          series_category: category, 
          scripture_text: scripture, 
          thumbnail_url: finalThumbnail 
        }
      ]);

    if (error) {
      setMessage({ text: `Error: ${error.message}`, type: 'error' });
    } else {
      setMessage({ text: 'Sermon published successfully!', type: 'success' });
      // Clear form
      setTitle('');
      setContent('');
      setScripture('');
      setThumbnailUrl('');
      // Keep category as is, in case he wants to post another in the same series
    }
    
    setIsSubmitting(false);
    
    // Clear success message after 5 seconds
    setTimeout(() => setMessage({ text: '', type: '' }), 5000);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading secure area...</div>;

  // Automated Migration Function with Real Image Extraction
  const handleImportOldSermons = async () => {
    if (!window.confirm("This will clear and re-import all old sermons with their real images from the WordPress site. Proceed?")) return;
    
    setIsSubmitting(true);
    setMessage({ text: 'Fetching old sermons and real images from thesoultonic.org...', type: 'info' });

    try {
      // 1. Fetch posts with ?_embed=1 to include featured media details
      const res = await fetch('https://thesoultonic.org/wp-json/wp/v2/posts?per_page=100&_embed=1');
      if (!res.ok) throw new Error("Could not connect to old WordPress site API.");
      
      const posts = await res.json();
      let importedCount = 0;

      for (const post of posts) {
        // Clean title
        const cleanTitle = post.title.rendered
          .replace(/&#8211;/g, '–')
          .replace(/&#8217;/g, "'")
          .replace(/&#8220;/g, '"')
          .replace(/&#8221;/g, '"');

        // Auto-categorize
        let category = 'The Soul Tonic';
        const lowerTitle = cleanTitle.toLowerCase();
        if (lowerTitle.includes('care')) category = 'The Soul Care';
        else if (lowerTitle.includes('prophetic') || lowerTitle.includes('prayer')) category = 'The Prophetic Prayers';

        // 2. Extract Real Featured Image from WordPress
        let realImageUrl = null;

        // Option A: Check WordPress Featured Media
        if (post._embedded && post._embedded['wp:featuredmedia'] && post._embedded['wp:featuredmedia'][0]) {
          realImageUrl = post._embedded['wp:featuredmedia'][0].source_url;
        }

        // Option B: Scan the content HTML for the first <img> tag if no featured image exists
        if (!realImageUrl) {
          const imgRegex = /<img[^>]+src=["']([^"']+)["']/i;
          const match = post.content.rendered.match(imgRegex);
          if (match && match[1]) {
            realImageUrl = match[1];
          }
        }

        // Option C: Fallback to reliable placeholder if no image exists in post
        if (!realImageUrl) {
          realImageUrl = getDefaultThumbnail(category);
        }

        // Insert into Supabase
        const { error } = await supabase.from('sermons').insert([
          {
            title: cleanTitle,
            content: post.content.rendered,
            series_category: category,
            thumbnail_url: realImageUrl,
            created_at: post.date
          }
        ]);

        if (!error) importedCount++;
      }

      setMessage({ text: `Success! Re-imported ${importedCount} old sermons with their real images!`, type: 'success' });
    } catch (err) {
      setMessage({ text: `Import Error: ${err.message}`, type: 'error' });
    }

    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-sm p-6 border border-gray-200">
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <div className="flex gap-4">
            <button 
              onClick={handleImportOldSermons}
              disabled={isSubmitting}
              className="text-xs bg-cyan-500 hover:bg-cyan-600 text-white font-bold px-4 py-2 rounded-md transition-colors"
            >
              📥 Import Old Sermons
            </button>
            <button onClick={handleLogout} className="text-xs bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-md transition-colors font-medium text-gray-700">
              Logout
            </button>
          </div>
        </div>

        <h2 className="text-xl font-bold text-pink-600 mb-6">Publish a New Sermon</h2>

        {message.text && (
          <div className={`p-4 mb-6 rounded-md ${message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sermon Title *</label>
              <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" placeholder="e.g. The Sovereignty Of God" />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Series Category *</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500 bg-white">
                <option value="The Soul Tonic">The Soul Tonic</option>
                <option value="The Soul Care">The Soul Care</option>
                <option value="The Prophetic Prayers">The Prophetic Prayers</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* Scripture */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Scripture Reference</label>
              <input type="text" value={scripture} onChange={(e) => setScripture(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" placeholder="e.g. 1 Thessalonians 5:2" />
            </div>

            {/* Optional Thumbnail */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Custom Thumbnail URL (Optional)</label>
              <input type="url" value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-pink-500 focus:border-pink-500" placeholder="Leave blank to auto-generate" />
            </div>
          </div>

          {/* Rich Text Editor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Sermon Content *</label>
            <div className="bg-white">
              <ReactQuill 
                theme="snow" 
                value={content} 
                onChange={setContent} 
                className="h-64 mb-12" // mb-12 is needed because toolbar takes up space
              />
            </div>
          </div>

          <div className="pt-4 border-t">
            <button type="submit" disabled={isSubmitting || !content} className="w-full md:w-auto px-8 py-3 bg-pink-600 text-white font-bold rounded-md hover:bg-pink-700 transition-colors disabled:opacity-50">
              {isSubmitting ? 'Publishing...' : 'Publish Sermon'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}