import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function AttractionDetails() {
    const { id } = useParams();
    const [attraction, setAttraction] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        // Backend එකෙන් අදාළ ID එකට අදාළ දත්ත ගෙන්වීම
        // මෙහි 5000 වෙනුවට ඔබේ Backend port එක පාවිච්චි කරන්න
        axios.get(`http://localhost:5000/api/attractions/${id}`)
            .then(res => {
                setAttraction(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching data:", err);
                setError(true);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div style={{ textAlign: 'center', padding: '100px' }}>
                <div className="loader">Loading Details...</div>
            </div>
        );
    }

    if (error || !attraction) {
        return (
            <div style={{ padding: '100px 20px', textAlign: 'center' }}>
                <h2 style={{ color: '#ff4d4d' }}>Oops! Location Not Found</h2>
                <p>We couldn't find details for ID: <strong>{id}</strong></p>
                <Link to="/" style={{ color: '#007bff', textDecoration: 'none' }}>← Back to Home</Link>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto', fontFamily: 'sans-serif' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#007bff' }}>← Back to Home</Link>
            
            <h1 style={{ marginTop: '20px', color: '#333' }}>{attraction.name}</h1>
            <span style={{ background: '#007bff', color: 'white', padding: '5px 15px', borderRadius: '20px', fontSize: '12px' }}>
                {attraction.category}
            </span>
            
            <div style={{ marginTop: '20px' }}>
                <img 
                    src={attraction.imageUrl} 
                    alt={attraction.name} 
                    style={{ width: '100%', borderRadius: '15px', maxHeight: '450px', objectFit: 'cover', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }} 
                />
            </div>

            <div style={{ marginTop: '30px', lineHeight: '1.6' }}>
                <h3>About the Place</h3>
                <p>{attraction.description}</p>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px', background: '#f9f9f9', padding: '20px', borderRadius: '10px' }}>
                    <div>
                        <p><strong>⏰ Opening Hours:</strong> {attraction.openingHours}</p>
                        <p><strong>🎟️ Entry Fee:</strong> {attraction.entryFee}</p>
                    </div>
                    <div>
                        <p><strong>📍 Distance:</strong> {attraction.distance} km</p>
                        <p><strong>🚗 Transport:</strong> {attraction.transport || "Not specified"}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AttractionDetails;