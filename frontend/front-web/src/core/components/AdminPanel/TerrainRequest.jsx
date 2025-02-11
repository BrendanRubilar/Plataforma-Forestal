
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const FitBounds = ({ geojson }) => {
  const map = useMap();
  useEffect(() => {
    if (geojson) {
      const layer = L.geoJSON(geojson);
      map.fitBounds(layer.getBounds());
    }
  }, [map, geojson]);
  return null;
};

const PolygonMap = ({ polygonId }) => {
  const [polygonSubmission, setPolygonSubmission] = useState(null);

  useEffect(() => {
    if (!polygonId) return;

    fetch(`http://localhost:8000/polygon_submissions/${polygonId}`)
      .then(response => response.json())
      .then(data => {
        if (data && data.polygon) {
          let polygon = data.polygon;
          if (typeof polygon === 'string') {
            try {
              polygon = JSON.parse(polygon);
            } catch (err) {
              console.error('Error parsing polygon GeoJSON:', err);
              return;
            }
          }
          setPolygonSubmission({ ...data, polygon });
        } else {
          console.error('Polygon data not found:', data);
        }
      })
      .catch(error => console.error('Error fetching polygon:', error));
  }, [polygonId]);

  if (!polygonSubmission) return <div>Loading...</div>;

  return (
    <MapContainer style={{ height: '100vh', width: '100%' }} center={[0, 0]} zoom={13}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <GeoJSON data={polygonSubmission.polygon} />
      <FitBounds geojson={polygonSubmission.polygon} />
    </MapContainer>
  );
};

export default PolygonMap;