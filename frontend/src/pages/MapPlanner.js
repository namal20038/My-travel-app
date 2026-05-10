import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet-routing-machine';
import 'leaflet/dist/leaflet.css';

// Leaflet Marker Settings
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const bandarawelaCenter = [6.8310, 80.9880];

const placesData = [
    { _id: "1", name: "Lipton’s Seat", category: "Nature", tips: "උදේ 6ට පෙර යන්න. සීතල නිසා ජැකට් එකක් අවශ්‍යයි.", duration: "පැය 3", coords: [6.7801, 81.0150] },
    { _id: "2", name: "Adisham Hall", category: "Heritage", tips: "සති අන්තයේ පමණක් විවෘතයි. නිහඬව සිටීම වැදගත්.", duration: "පැය 1.5", coords: [6.8150, 80.9660] },
    { _id: "3", name: "Dowa Rock Temple", category: "Religious", tips: "සංස්කෘතික ස්ථානයක් බැවින් විනීත ඇඳුමෙන් සැරසෙන්න.", duration: "පැය 1", coords: [6.8322, 81.0114] },
    { _id: "4", name: "Ravana Falls", category: "Water Attractions", tips: "වැසි දිනවල දිය නෑමෙන් වලකින්න. පින්තූර ගැනීමට කදිමයි.", duration: "විනාඩි 45", coords: [6.8400, 81.0500] },
    { _id: "9", name: "Nine Arch Bridge", category: "Heritage", tips: "කෝච්චිය එන වේලාව කලින් පරීක්ෂා කර යන්න.", duration: "පැය 2", coords: [6.8768, 81.0608] },
    { _id: "10", name: "Ella Rock", category: "Nature", tips: "හොඳින් වතුර අරන් යන්න. කඳු නැගීමට සපත්තු පාවිච්චි කරන්න.", duration: "පැය 4", coords: [6.8570, 81.0450] }
];

// --- ERROR FIXED ROUTING COMPONENT ---
const Routing = ({ from, to }) => {
    const map = useMap();
    const routingControlRef = useRef(null);

    useEffect(() => {
        if (!map || !from || !to) return;

        // පැරණි Routing Control එකක් ඇත්නම් එය ආරක්ෂිතව ඉවත් කිරීම
        if (routingControlRef.current) {
            try {
                map.removeControl(routingControlRef.current);
            } catch (e) {
                console.warn("Cleanup error handled");
            }
        }

        // අලුත් Routing Control එක නිර්මාණය
        routingControlRef.current = L.Routing.control({
            waypoints: [L.latLng(from[0], from[1]), L.latLng(to[0], to[1])],
            routeWhileDragging: false,
            addWaypoints: false,
            draggableWaypoints: false,
            fitSelectedRoutes: true,
            show: false, // Map එක මැද පැනලය නොපෙන්වීමට
            lineOptions: {
                styles: [{ color: '#007bff', weight: 6, opacity: 0.8 }]
            }
        }).addTo(map);

        return () => {
            if (routingControlRef.current && map) {
                try {
                    map.removeControl(routingControlRef.current);
                    routingControlRef.current = null;
                } catch (e) {
                    // removeLayer null error එක මෙතැනින් මගහරියි
                    console.log("Routing removed safely.");
                }
            }
        };
    }, [map, from, to]);

    return null;
};

const MapPlanner = () => {
    const [targetPlace, setTargetPlace] = useState(null);

    return (
        <div style={{ display: 'flex', height: '100vh', flexDirection: 'row' }}>
            {/* Sidebar */}
            <div style={{ width: '350px', background: '#fff', padding: '20px', boxShadow: '2px 0 5px rgba(0,0,0,0.1)', zIndex: 1000, overflowY: 'auto' }}>
                <h2 style={{ color: '#007bff' }}>Route Planner 🗺️</h2>
                <p style={{ fontSize: '13px', color: '#666' }}>ස්ථානයක් තෝරා මාර්ගය බලන්න.</p>
                <hr />

                {placesData.map(place => (
                    <div 
                        key={place._id} 
                        onClick={() => setTargetPlace(place)}
                        style={{ 
                            padding: '12px', marginBottom: '10px', borderRadius: '8px', cursor: 'pointer',
                            border: targetPlace?._id === place._id ? '2px solid #007bff' : '1px solid #ddd',
                            background: targetPlace?._id === place._id ? '#eef6ff' : '#fff'
                        }}
                    >
                        <h4 style={{ margin: 0 }}>{place.name}</h4>
                        <small>{place.category}</small>
                    </div>
                ))}

                {targetPlace && (
                    <div style={{ marginTop: '20px', padding: '15px', background: '#f0fdf4', borderRadius: '10px', borderLeft: '5px solid #22c55e' }}>
                        <h4 style={{ margin: '0 0 5px 0', color: '#166534' }}>💡 Travel Info</h4>
                        <p style={{ fontSize: '14px', margin: '5px 0' }}><strong>⏱️ කාලය:</strong> {targetPlace.duration}</p>
                        <p style={{ fontSize: '14px', margin: '5px 0' }}><strong>📝 උපදෙස්:</strong> {targetPlace.tips}</p>
                    </div>
                )}
            </div>

            {/* Map */}
            <div style={{ flex: 1, position: 'relative' }}>
                <MapContainer center={bandarawelaCenter} zoom={13} style={{ height: '100%', width: '100%' }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    
                    {targetPlace && <Routing from={bandarawelaCenter} to={targetPlace.coords} />}

                    {placesData.map(place => (
                        <Marker key={place._id} position={place.coords}>
                            <Popup><strong>{place.name}</strong></Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>
        </div>
    );
};

export default MapPlanner;