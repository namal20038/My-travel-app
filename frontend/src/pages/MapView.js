import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import axios from 'axios';

// සිතියමේ ලකුණු සඳහා Icon එක
const mapIcon = new L.Icon({
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
    iconSize: [38, 38], iconAnchor: [19, 38], popupAnchor: [0, -38]
});

// ස්ථාන 10 ම අඩංගු දත්ත ගොන්න
const placesData = [
    { _id: "1", name: "Lipton’s Seat", category: "Nature", imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d", coordinates: { lat: 6.7801, lng: 81.0150 } },
    { _id: "2", name: "Adisham Hall", category: "Heritage", imageUrl: "https://upload.wikimedia.org/wikipedia/commons/4/41/Adisham_Bungalow.jpg", coordinates: { lat: 6.8150, lng: 80.9660 } },
    { _id: "3", name: "Dowa Rock Temple", category: "Religious", imageUrl: "https://images.unsplash.com/photo-1625834317364-b32c140fd360", coordinates: { lat: 6.8322, lng: 81.0114 } },
    { _id: "4", name: "Ravana Falls", category: "Water Attractions", imageUrl: "https://images.unsplash.com/photo-1580193330221-5079a61365a3", coordinates: { lat: 6.8400, lng: 81.0500 } },
    { _id: "5", name: "St. Benedict’s Monastery", category: "Religious", imageUrl: "https://images.unsplash.com/photo-1540397106260-e24a507a088c", coordinates: { lat: 6.8145, lng: 80.9665 } },
    { _id: "6", name: "Bandarawela Railway Station", category: "Heritage", imageUrl: "https://images.unsplash.com/photo-1565128952865-bc87042a420b", coordinates: { lat: 6.8310, lng: 80.9880 } },
    { _id: "7", name: "Pilkington Point", category: "Nature", imageUrl: "https://images.unsplash.com/photo-1588169992562-b9122fb48dd3", coordinates: { lat: 6.7720, lng: 81.0010 } },
    { _id: "8", name: "Dambatenne Tea Factory", category: "Cultural", imageUrl: "https://images.unsplash.com/photo-1590059379015-467975b31057", coordinates: { lat: 6.7820, lng: 81.0120 } },
    { _id: "9", name: "Demodara Nine Arch Bridge", category: "Heritage", imageUrl: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07", coordinates: { lat: 6.8768, lng: 81.0608 } },
    { _id: "10", name: "Ella Rock", category: "Nature", imageUrl: "https://images.unsplash.com/photo-1581404476143-df3137423440", coordinates: { lat: 6.8570, lng: 81.0450 } }
];

const MapView = () => {
    const [locations, setLocations] = useState(placesData);

    useEffect(() => {
        axios.get('http://localhost:5000/api/attractions')
            .then(res => { if (res.data.length > 0) setLocations(res.data); })
            .catch(err => console.log("Using internal Map data."));
    }, []);

    return (
        <div className="map-page">
            <h2 style={{textAlign: "center", color: "#1b5e20", marginBottom: "20px"}}>Interactive Tourist Map</h2>
            <MapContainer center={[6.8314, 80.9891]} zoom={12} className="leaflet-map">
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                {locations.map(p => p.coordinates && (
                    <Marker key={p._id} position={[p.coordinates.lat, p.coordinates.lng]} icon={mapIcon}>
                        <Popup>
                            <div className="map-popup-box">
                                <img src={p.imageUrl} alt={p.name} />
                                <h4>{p.name}</h4>
                                <p style={{margin: "5px 0", fontSize: "0.85rem"}}>{p.category}</p>
                                {/* නවීන Explore Button එක */}
                                <button className="btn-explore-modern">Explore Now ➔</button>
                            </div>
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
};

export default MapView;