import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Itinerary = () => {
    const [allPlaces, setAllPlaces] = useState([]);
    const [selectedPack, setSelectedPack] = useState('Family');
    const [itinerary, setItinerary] = useState([]);

    // වාහන පිළිබඳ විස්තර
    const transportOptions = {
        Family: { vehicle: "Van / SUV", capacity: "6-8 Person", advice: "බණ්ඩාරවෙල කඳු පාරවල් නිසා AC සහිත Van එකක් වඩාත් පහසුයි." },
        Adventure: { vehicle: "Tuk-Tuk / Bike", capacity: "2-3 Person", advice: "කුඩා පාරවල් වල යාමට සහ ලස්සන දර්ශන නැරඹීමට Tuk-Tuk එකක් හොඳම තේරීමක්." },
        Couple: { vehicle: "Private Car", capacity: "2-4 Person", advice: "නිදහසේ සහ ආරක්ෂිතව ගමන් කිරීමට Hybrid Car එකක් සුදුසුයි." }
    };

    useEffect(() => {
        axios.get('http://localhost:5000/api/attractions')
            .then(res => {
                setAllPlaces(res.data);
                generatePlan(res.data, 'Family');
            });
    }, []);

    const generatePlan = (data, type) => {
        let filtered = [];
        if (type === 'Family') filtered = data.filter(p => ["Adisham Hall", "Dowa Rock Temple", "Lipton’s Seat"].includes(p.name));
        else if (type === 'Adventure') filtered = data.filter(p => ["Ella Rock", "Ravana Falls", "Nine Arch Bridge"].includes(p.name));
        else filtered = data.filter(p => ["Lipton’s Seat", "Adisham Hall", "St. Benedict’s Monastery"].includes(p.name));
        
        setItinerary(filtered);
        setSelectedPack(type);
    };

    return (
        <div className="itinerary-smart-page">
            <div className="pack-selector-section">
                <h2>Select Your Travel Pack</h2>
                <div className="pack-grid">
                    <div className={`pack-card ${selectedPack === 'Family' ? 'active' : ''}`} onClick={() => generatePlan(allPlaces, 'Family')}>
                        <h3>👨‍👩‍👧‍👦 Family Combo</h3>
                        <p>Relaxing & Educational</p>
                    </div>
                    <div className={`pack-card ${selectedPack === 'Adventure' ? 'active' : ''}`} onClick={() => generatePlan(allPlaces, 'Adventure')}>
                        <h3>🧗 Adventure Pack</h3>
                        <p>Hiking & Nature Trails</p>
                    </div>
                    <div className={`pack-card ${selectedPack === 'Couple' ? 'active' : ''}`} onClick={() => generatePlan(allPlaces, 'Couple')}>
                        <h3>💑 Romantic Couple</h3>
                        <p>Scenic & Peaceful</p>
                    </div>
                </div>
            </div>

            <div className="transport-info-box">
                <h4>🚖 Suggested Transport: {transportOptions[selectedPack].vehicle}</h4>
                <p>{transportOptions[selectedPack].advice}</p>
            </div>

            <div className="itinerary-timeline-modern">
                <h3>Scheduled Itinerary</h3>
                {itinerary.map((place, index) => (
                    <div key={place._id} className="timeline-step">
                        <div className="step-count">{index + 1}</div>
                        <div className="step-content">
                            <img src={place.imageUrl} alt={place.name} />
                            <div className="step-text">
                                <h4>{place.name}</h4>
                                <p className="step-dist">📍 {place.distance} km away</p>
                                <p>{place.description.substring(0, 100)}...</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Itinerary;