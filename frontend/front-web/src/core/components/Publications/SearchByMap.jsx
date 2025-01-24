import React, { useRef, useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, Tooltip, useMapEvents, Circle } from "react-leaflet";
import chileData from "./map.json";
import "leaflet/dist/leaflet.css";
import "./map.css";
import './searchbymap.css';

const regionCoordinates = {
  "Arica y Parinacota": [-18.4783, -70.3126],
  "Tarapacá": [-20.2133, -70.1482],
  "Antofagasta": [-23.6500, -70.4000],
  "Atacama": [-27.3700, -70.3300],
  "Coquimbo": [-29.9500, -71.3300],
  "Valparaíso": [-33.0458, -71.6197],
  "Metropolitana": [-33.4489, -70.6693],
  "O'Higgins": [-34.1654, -70.7399],
  "Maule": [-35.4267, -71.6554],
  "Ñuble": [-36.7226, -72.2400],
  "Biobío": [-36.8201, -73.0444],
  "Araucanía": [-38.7359, -72.5904],
  "Los Ríos": [-39.8196, -73.2452],
  "Los Lagos": [-41.4717, -72.9361],
  "Aysén": [-45.5752, -72.0662],
  "Magallanes": [-53.1638, -70.9171],
};

function removeDiacritics(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const MapEvents = ({ onBoundsChange }) => {
  useMapEvents({
    moveend: (e) => {
      const map = e.target;
      const bounds = map.getBounds();
      onBoundsChange(bounds);
    },
    zoomend: (e) => {
      const map = e.target;
      const bounds = map.getBounds();
      onBoundsChange(bounds);
    },
  });

  return null;
};

const SearchByMap = ({ region, onBoundsChange, onDraggableMarkerChange }) => {
  const mapRef = useRef(null);
  const [publications, setPublications] = useState([]);
  const [showSearchMarker, setShowSearchMarker] = useState(false);


  const [markerPosition, setMarkerPosition] = useState([-35.6751, -71.5430]);
  const [searchRadius] = useState(50000); // Radio en metros (ej. 50 km)

  const toggleSearchMarker = () => {
    setShowSearchMarker((prev) => !prev);
  };


  const handleDragEnd = (e) => {
    const newPos = e.target.getLatLng();
    setMarkerPosition([newPos.lat, newPos.lng]);
    if (onDraggableMarkerChange) {
      onDraggableMarkerChange([newPos.lat, newPos.lng], searchRadius);
    }
  };

  useEffect(() => {
    if (mapRef.current) {
      const finalRegion = region || "Biobío";
      const foundKey = Object.keys(regionCoordinates).find((key) =>
        removeDiacritics(key).toLowerCase().includes(removeDiacritics(finalRegion).toLowerCase())
      );
      if (foundKey) {
        mapRef.current.setView(regionCoordinates[foundKey], 7, { animate: true });
      }
    }
  }, [region]);

  useEffect(() => {
    console.log("Fetching publications...");
    fetch("http://localhost:8000/publications") // Asegúrate de que esta URL es correcta
      .then((response) => {
        console.log("Response received:", response);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        console.log("Fetched publications:", data);
        setPublications(data);
      })
      .catch((error) => console.error("Error fetching publications:", error));
  }, []);

  const onEachFeature = (feature, layer) => {
    layer.setStyle({
      color: "black",
      weight: 0.5,
      fillColor: "rgba(175, 225, 38, 0.46)",
      fillOpacity: 0.5,
    });
  };

  return (
    <MapContainer
      center={[-35.6751, -71.5430]}
      zoom={5}
      scrollWheelZoom={true}
      style={{ height: "600px", width: "100%" }}
      ref={mapRef}
    >

      {/* Botón en esquina superior derecha */}
      <div style={{ position: "absolute", top: 10, right: 10, zIndex: 1000 }}>
        <button onClick={toggleSearchMarker}>
          {showSearchMarker ? "Quitar radio" : "Crear radio"}
        </button>
      </div>

      <MapEvents onBoundsChange={onBoundsChange} />
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <GeoJSON data={chileData} onEachFeature={onEachFeature} />

      {/* Marcador y círculo de búsqueda (solo si está activo) */}
      {showSearchMarker && (
        <>
          <Marker
            position={markerPosition}
            draggable={true}
            eventHandlers={{ dragend: handleDragEnd }}
          />
          <Circle center={markerPosition} radius={searchRadius} />
        </>
      )}

      {/* Marcadores de publicaciones (solo si el marcador de búsqueda está inactivo) */}
      {!showSearchMarker && publications.map((publication) => {
        try {
          const [lat, lng] = publication.map_coords.split(',').map(Number);
          if (!isNaN(lat) && !isNaN(lng)) {
            return (
              <Marker key={publication.id} position={[lat, lng]}>
                <Tooltip direction="top" offset={[0, -20]} opacity={1} permanent={false}>
                  <div className="preview-card">
                    <img
                      src={publication.image || '/images/publicationDemo.jpg'}
                      alt={`Publicación ${publication.id}`}
                      className="preview-image"
                    />
                    <h5 className="preview-title">{publication.title}</h5>
                    <div className="preview-text">
                      <p><i className="bi bi-geo-alt"></i> {publication.region}</p>
                      <p><i className="bi bi-currency-dollar icon"></i> {publication.price}</p>
                    </div>
                  </div>
                </Tooltip>
                <Popup>
                  <strong>{publication.title}</strong><br />
                  {publication.description}
                </Popup>
              </Marker>
            );
          }
        } catch (error) {
          console.error("Invalid coordinates:", publication.map_coords);
        }
        return null;
      })}
    </MapContainer>
  );
};

export default SearchByMap;