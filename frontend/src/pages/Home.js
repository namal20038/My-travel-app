import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

// ස්ථාන 10 ම අඩංගු සම්පූර්ණ දත්ත ගොන්න
const placesData = [
    { _id: "1", name: "Lipton’s Seat", category: "Nature", description: "A world-famous viewpoint located in the Dambatenne tea estate where Sir Thomas Lipton surveyed his tea empire.", distance: 18.0, openingHours: "5:00 AM - 5:00 PM", entryFee: "Rs. 250", imageUrl: "https://www.travelmapsrilanka.com/destinations/destinationimages/explore-liptons-seat.jpg", coordinates: { lat: 6.7801, lng: 81.0150 } },
    { _id: "2", name: "Adisham Hall", category: "Heritage", description: "A Benedictine monastery and country house built in 1931, famous for its Tudor-style architecture.", distance: 4.5, openingHours: "9:00 AM - 4:00 PM", entryFee: "Rs. 150", imageUrl: "https://www.visitella.com/img/places/adisham-bungalow/966_1104/1.jpg", coordinates: { lat: 6.8150, lng: 80.9660 } },
    { _id: "3", name: "Dowa Rock Temple", category: "Religious", description: "A historic cave temple containing a 38-foot tall unfinished Buddha statue carved directly into the rock face.", distance: 6.0, openingHours: "7:00 AM - 6:00 PM", entryFee: "Free", imageUrl: "https://www.lanka-excursions-holidays.com/uploads/4/0/2/1/40216937/editor/399306.jpg?1673320860", coordinates: { lat: 6.8322, lng: 81.0114 } },
    { _id: "4", name: "Ravana Falls", category: "Water Attractions", description: "One of the widest waterfalls in Sri Lanka, linked to the legendary tales of the Ramayana.", distance: 12.0, openingHours: "24 Hours", entryFee: "Free", imageUrl: "https://as2.ftcdn.net/v2/jpg/05/14/37/49/1000_F_514374908_GbXfGs1c7zy5fw6XYna07K7LY3UGwalZ.jpg", coordinates: { lat: 6.8400, lng: 81.0500 } },
    { _id: "5", name: "St. Benedict’s Monastery", category: "Religious", description: "A peaceful religious site surrounded by orchards, offering a serene atmosphere for visitors.", distance: 4.5, openingHours: "9:00 AM - 4:30 PM", entryFee: "Free", imageUrl: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/a6/1e/5b/pidurangala.jpg?w=1200&h=-1&s=1", coordinates: { lat: 6.8145, lng: 80.9665 } },
    { _id: "6", name: "Bandarawela Railway Station", category: "Heritage", description: "A colonial-era railway station featuring iconic British architecture and historical charm.", distance: 0.5, openingHours: "24 Hours", entryFee: "Free", imageUrl: "https://www.themiracleisland.com/images/sri-lanka-guide/mansion-buildings-and-wartime-cemeteries/bandarawela-railway-station/01.jpg", coordinates: { lat: 6.8310, lng: 80.9880 } },
    { _id: "7", name: "Pilkington Point", category: "Nature", description: "A scenic viewpoint providing a panoramic view of the Uva and Southern provinces of Sri Lanka.", distance: 15.0, openingHours: "6:00 AM - 6:00 PM", entryFee: "Free", imageUrl: "https://tse1.mm.bing.net/th/id/OIP.JvhcdZEWvFhsPAYQtKDiwgHaEK?pid=Api&h=220&P=0", coordinates: { lat: 6.7720, lng: 81.0010 } },
    { _id: "8", name: "Dambatenne Tea Factory", category: "Cultural", description: "Built in 1890 by Sir Thomas Lipton, this is the most famous tea factory in the Bandarawela region.", distance: 10.0, openingHours: "8:00 AM - 6:00 PM", entryFee: "Rs. 500", imageUrl: "https://c8.alamy.com/comp/HNHAR2/the-main-building-of-dambatenne-tea-factory-also-known-as-sir-lipton-HNHAR2.jpg", coordinates: { lat: 6.7820, lng: 81.0120 } },
    { _id: "9", name: "Demodara Nine Arch Bridge", category: "Heritage", description: "A massive bridge constructed entirely from bricks and cement without using a single piece of steel.", distance: 14.0, openingHours: "24 Hours", entryFee: "Free", imageUrl: "https://windows10spotlight.com/wp-content/uploads/2022/10/637b7894db131e5d9b3d2bbb16ec1c7c.jpg", coordinates: { lat: 6.8768, lng: 81.0608 } },
    { _id: "10", name: "Ella Rock", category: "Nature", description: "A popular cliff located high above Ella village, offering breathtaking views of the Ella Gap.", distance: 13.0, openingHours: "5:00 AM - 6:00 PM", entryFee: "Free", imageUrl: "https://www.lankatourexperts.com/wp-content/uploads/2023/12/Ella-rock-sunrise.webp", coordinates: { lat: 6.8570, lng: 81.0450 } }
];

const Home = () => {
    const [places, setPlaces] = useState(placesData);
    const [activeCat, setActiveCat] = useState('All');

    useEffect(() => {
        axios.get('http://localhost:5000/api/attractions')
            .then(res => { if (res.data.length > 0) setPlaces(res.data); })
            .catch(err => console.log("Using internal data."));
    }, []);

    const filtered = activeCat === 'All' ? places : places.filter(p => p.category === activeCat);

    return (
        <div className="home-wrapper">
            <header className="hero">
                <div className="hero-content">
                    <h1>Explore Bandarawela</h1>

                    {/* --- අලුතින් එක් කළ කොටස: Interactive Map Planner Link --- */}
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '25px' }}>
                        <Link to="/map-planner" style={{ textDecoration: 'none' }}>
                            <div style={{ 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: '15px', 
                                background: 'rgba(255, 255, 255, 0.9)', 
                                padding: '12px 25px', 
                                borderRadius: '50px', 
                                boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                                border: '2px solid #007bff',
                                cursor: 'pointer',
                                transition: '0.3s'
                            }}
                            className="map-banner-link"
                            >
                                <span style={{ fontSize: '24px' }}>📍</span>
                                <div style={{ textAlign: 'left' }}>
                                    <h4 style={{ margin: 0, color: '#007bff' }}>Interactive Map & Route Planner</h4>
                                    <p style={{ margin: 0, fontSize: '12px', color: '#555' }}>Calculate distances & View travel tips</p>
                                </div>
                                <span style={{ fontSize: '20px', color: '#007bff', marginLeft: '10px' }}>→</span>
                            </div>
                        </Link>
                    </div>
                    {/* -------------------------------------------------- */}

                    <div className="filter-shelf">
                        {['All', 'Nature', 'Heritage', 'Religious', 'Water Attractions'].map(c => (
                            <button key={c} onClick={() => setActiveCat(c)} className={activeCat === c ? 'active' : ''}>{c}</button>
                        ))}
                    </div>
                </div>
            </header>

            <section className="places-section">
                <div className="places-grid">
                    {filtered.map(p => (
                        <div key={p._id} className="smart-card">
                            <div className="card-media">
                                <img src={p.imageUrl} alt={p.name} />
                                <div className="dist-tag">{p.distance} km</div>
                            </div>
                            <div className="card-body">
                                <span className="cat-badge">{p.category}</span>
                                <h3>{p.name}</h3>
                                <p>{p.description.substring(0, 85)}...</p>
                                <div className="card-footer">
                                    <span>⏰ {p.openingHours}</span>
                                    
                                    <Link to={`/attraction/${p._id}`}>
                                        <button className="btn-details-modern">View Details</button>
                                    </Link>
                                    
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;