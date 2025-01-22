import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './map.css';

function parseCoordinates(coordString) {
    const [lat, lng] = coordString.split(',').map(Number);
    return [lat, lng];
}

const MapComponent = ({ map_coords }) => {
    const [latitude, longitude] = parseCoordinates(map_coords);

    return (
        
        <div style={{ width: '40%', height: '400px' }}>  {/* Alto relativo para probar */}
            <MapContainer
                center={[latitude,longitude]}
                zoom={13}
                scrollWheelZoom={false}
                className="map"
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[latitude ,longitude]}>
                    <Popup>
                        A pretty CSS3 popup. <br /> Easily customizable.
                    </Popup>
                </Marker>
            </MapContainer>
        </div>

    )
}

export default MapComponent;