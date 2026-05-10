import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import MapView from './pages/MapView';
import Itinerary from './pages/Itinerary';
import AttractionDetails from './pages/AttractionDetails';
import MapPlanner from './pages/MapPlanner';
import Login from './pages/Login';
import Review from './pages/Review'; // අලුතින් සාදාගත් Review පිටුව Import කිරීම
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-shell">
        <nav className="main-nav">
          <div className="nav-brand">Bandarawela<span>Travels</span></div>
          <div className="nav-links">
            <Link to="/" className="nav-link">🏠 Home</Link>
            <Link to="/map" className="nav-link">📍 Map View</Link>
            <Link to="/map-planner" className="nav-link">🗺️ Planner</Link> 
            <Link to="/itinerary" className="nav-link btn-itinerary">📅 Smart Plan</Link>
            <Link to="/login" className="nav-link">🔑 Login</Link>
            {/* Navbar එකට Review පිටුවට යාමට Link එකක් */}
            <Link to="/reviews" className="nav-link">⭐ Reviews</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/itinerary" element={<Itinerary />} />
          <Route path="/attraction/:id" element={<AttractionDetails />} />
          <Route path="/map-planner" element={<MapPlanner />} />
          <Route path="/login" element={<Login />} />
          <Route path="/reviews" element={<Review />} /> {/* Review සඳහා වන Route එක */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;
