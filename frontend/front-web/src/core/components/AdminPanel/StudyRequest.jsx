import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import VectorGridStudy from './VectorGridStudy';
import 'leaflet/dist/leaflet.css';

const StudyRequest = ({ id }) => {
  const [studyData, setStudyData] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  useEffect(() => {
    console.log('Ejecutando useEffect, id:', id, 'token:', token);
    if (!id) {
      setLoading(false);
      return;
    }
    fetch(`http://localhost:8000/layer_study_request/${id}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
      .then(response => {
        if (!response.ok) {
          throw new Error('Error al obtener la información del estudio');
        }
        return response.json();
      })
      .then(data => {
        console.log('Data recibida:', data);
        setStudyData(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching study data:', error);
        setLoading(false);
      });
  }, [id, token]);

  if (loading) return <div>Cargando...</div>;
  if (!studyData) return <div>No se encontró información para este estudio.</div>;

  // Construye la coordenada a partir de x_coord y y_coord
  const coordinate = {
    lat: studyData.y_coord,
    lng: studyData.x_coord,
  };

  return (
    <div>
      <h2>Solicitud de Estudio</h2>
      <MapContainer
        center={[coordinate.lat, coordinate.lng]}
        zoom={14}
        minZoom={14}
        maxZoom={14}
        style={{ height: "100vh", width: "100%" }}
      >
        <TileLayer
          url="http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        {/* Marcador simple en la coordenada */}
        <Marker position={[coordinate.lat, coordinate.lng]}>
          <Popup>Ubicación del estudio.</Popup>
        </Marker>
        <VectorGridStudy layer_id={studyData.layer_id} url={studyData.url} coordinate={coordinate} />
      </MapContainer>
    </div>
  );
};

export default StudyRequest;