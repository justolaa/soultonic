// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import SermonsList from './pages/SermonsList'; // <-- Add this import
import SingleSermon from './pages/SingleSermon';
import MeetRev from './pages/MeetRev';
import Gallery from './pages/Gallery';

function App() {
  return (
    <Router>
      <div className="font-sans text-gray-900 antialiased">
        {/* We only want the Navbar to show on public pages, not admin pages */}
        <Routes>
          <Route path="/admin-login" element={null} />
          <Route path="/admin/*" element={null} />
          <Route path="*" element={<Navbar />} />
        </Routes>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about/meet-rev" element={<MeetRev />} /> {/* <-- ADD */}
          <Route path="/about/gallery" element={<Gallery />} />   {/* <-- ADD */}
           <Route path="/sermons/:seriesId" element={<SermonsList />} /> {/* <-- Add this route */}
           <Route path="/sermon/:id" element={<SingleSermon />} /> {/* <--- ADD THIS */}
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;