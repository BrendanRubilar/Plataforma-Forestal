import { useRef, useState, useEffect } from 'react';
import { MapContainer, TileLayer, FeatureGroup, useMapEvents } from 'react-leaflet';
import { EditControl } from 'react-leaflet-draw';
import VectorGridLayer from './VectorGridLayer';
import './searchbymap.css';
import Papa from 'papaparse';
import { useMap } from 'react-leaflet';
import MemoizedMarkerClusterGroup from './MemoizedMarkerClusterGroup';
import 'leaflet-draw/dist/leaflet.draw.css';


import { useNavigate } from 'react-router-dom';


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

const regions = [
  { name: 'Araucania', url: 'http://localhost:8080/data/Araucania/{z}/{x}/{y}.pbf', csv: '/AraucaniaMarcadores.csv' },
  { name: 'Aysen', url: 'http://localhost:8080/data/Aysen/{z}/{x}/{y}.pbf', csv: '/AysenMarcadores.csv' },
  { name: 'BioBio2', url: 'http://localhost:8080/data/BioBio2/{z}/{x}/{y}.pbf', csv: '/BioBioMarcadores.csv' },
  { name: 'Coquimbo', url: 'http://localhost:8080/data/Coquimbo/{z}/{x}/{y}.pbf', csv: '/CoquimboMarcadores.csv' },
  { name: 'LosLagos', url: 'http://localhost:8080/data/LosLagos/{z}/{x}/{y}.pbf', csv: '/LosLagosMarcadores.csv' },
  { name: 'LosRios', url: 'http://localhost:8080/data/LosRios/{z}/{x}/{y}.pbf', csv: '/LosRiosMarcadores.csv' },
  { name: 'Maule', url: 'http://localhost:8080/data/Maule/{z}/{x}/{y}.pbf', csv: '/MauleMarcadores.csv' },
  { name: 'Metropolitana', url: 'http://localhost:8080/data/Metropolitana/{z}/{x}/{y}.pbf', csv: '/MetropolitanaMarcadores.csv' },
  { name: 'Ñuble', url: 'http://localhost:8080/data/Ñuble/{z}/{x}/{y}.pbf', csv: '/ÑubleMarcadores.csv' },
  { name: 'Ohiggins', url: 'http://localhost:8080/data/Ohiggins/{z}/{x}/{y}.pbf', csv: '/OhigginsMarcadores.csv' },
  { name: 'Valparaiso', url: 'http://localhost:8080/data/Valparaiso/{z}/{x}/{y}.pbf', csv: '/ValparaisoMarcadores.csv' },
];

function removeDiacritics(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function CustomZoomControl() {
  const map = useMap();

  useEffect(() => {
    const zoomControl = L.control.zoom({
      position: 'bottomright'
    });
    map.addControl(zoomControl);

    return () => {
      map.removeControl(zoomControl);
    };
  }, [map]);

  return null;
}

const SearchByMap = ({ region, setRegion }) => {
  const mapRef = useRef(null);
  const featureGroupRef = useRef(null);
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [selectedPolygon, setSelectedPolygon] = useState(null);
  const [polygonPosition, setPolygonPosition] = useState(null);
  const [markers, setMarkers] = useState({});
  const [zoomLevel, setZoomLevel] = useState(14);
  const [drawnPolygon, setDrawnPolygon] = useState(null);

  const navigate = useNavigate();
  const handleNavigate = (id) => {
    navigate(`/plantaciones/${id}`);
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

  const loadMarkers = (region) => {
    Papa.parse(region.csv, {
      download: true,
      header: true,
      complete: (results) => {
        const regionMarkers = results.data.map((row) => {
          const lat = parseFloat(row.yCoords);
          const lng = parseFloat(row.xCoords);
          if (!isNaN(lat) && !isNaN(lng)) {
            return {
              lat,
              lng,
              info: row.Especie1,
            };
          }
          return null;
        }).filter(marker => marker !== null);
        setMarkers((prevMarkers) => ({
          ...prevMarkers,
          [region.name]: regionMarkers,
        }));
      },
      error: (error) => {
        console.error('Error loading CSV:', error);
      }
    });
  };

  const handleRegionToggle = (region) => {
    setSelectedRegions((prevSelected) =>
      prevSelected.includes(region.url)
        ? prevSelected.filter((r) => r !== region.url)
        : [...prevSelected, region.url]
    );
    if (!markers[region.name]) {
      loadMarkers(region);
    }
  };

  const handleSelectAll = () => {
    if (selectedRegions.length === regions.length) {
      setSelectedRegions([]);
    } else {
      setSelectedRegions(regions.map(region => region.url));
      regions.forEach(region => {
        if (!markers[region.name]) {
          loadMarkers(region);
        }
      });
    }
  };

  const handlePolygonClick = (properties) => {
    setSelectedPolygon(properties);
    console.log(properties)
    //handleNavigate(properties.Id)
  };

  const handleCloseInfoCard = () => {
    setSelectedPolygon(null);
    setPolygonPosition(null);
  };

  const ZoomHandler = () => {
    useMapEvents({
      zoomend: (e) => {
        setZoomLevel(e.target.getZoom());
      },
    });
    return null;
  };

  const handleCreated = (e) => {
    const layer = e.layer;
    const geoJson = layer.toGeoJSON();
    setDrawnPolygon(geoJson);
  };

  const handleConfirm = () => {
    if (drawnPolygon) {
      fetch('/api/solicitudes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: 'user-id', // Reemplaza con el ID del usuario
          geoJson: drawnPolygon,
        }),
      })
      .then(response => response.json())
      .then(data => {
        console.log('Solicitud enviada:', data);
        setDrawnPolygon(null); // Limpiar el polígono después de enviarlo
      })
      .catch(error => {
        console.error('Error al enviar la solicitud:', error);
      });
    }
  };

  return (
    <div className="map-container-2">
      <div className='bar-container'>
        <input
          type="text"
          placeholder="Buscar por región..."
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        />
        <button className='button'>Filtros</button>
      </div>

      <MapContainer center={[-36.8201, -73.0444]} ref={mapRef} zoom={14} minZoom={3} maxZoom={14} style={{ height: "100vh", width: "100%" }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <CustomZoomControl />

        <ZoomHandler />
        {zoomLevel === 14 && selectedRegions.map((url) => (
          <VectorGridLayer key={url} url={url} onPolygonClick={handlePolygonClick} />
        ))}

        {regions.map((region) => (
          selectedRegions.includes(region.url) && markers[region.name] && zoomLevel !== 14 && (
            <MemoizedMarkerClusterGroup key={region.name} markers={markers[region.name]} />
          )
        ))}

        <FeatureGroup ref={featureGroupRef}>
          <EditControl
            position="topright"
            onCreated={handleCreated}
            draw={{
              rectangle: false,
              circle: false,
              circlemarker: false,
              marker: false,
              polyline: false,
              polygon: true,
            }}
            edit={{
              featureGroup: featureGroupRef.current,
            }}
          />
        </FeatureGroup>
      </MapContainer>

      {drawnPolygon && (
        <div className="confirmation-container">
          <button onClick={handleConfirm}>Enviar Polígono</button>
        </div>
      )}

      <div className="sidebar">
        <div className='title-bar'>
          <img src="/logo.png" alt="Logo" className="logo" />
          <h1>Forest Trading</h1>
        </div>

        <div className="region-checkbox-container">
          <button className="" onClick={handleSelectAll}>
            {selectedRegions.length === regions.length ? 'Desactivar todas las regiones' : 'Activar todas las regiones'}
          </button>
          {regions.map((region) => (
            <label key={region.name} className="region-checkbox-label">
              <input
                type="checkbox"
                checked={selectedRegions.includes(region.url)}
                onChange={() => handleRegionToggle(region)}
              />
              <span>{region.name}</span>
            </label>
          ))}
        </div>
      </div>

      {selectedPolygon && polygonPosition && (
        <div
          className="polygon-info-card"
          style={{ top: polygonPosition.y + 10, left: polygonPosition.x }}
        >
          <button className="close-button" onClick={handleCloseInfoCard}>X</button>
          <h3>Información de plantación</h3>
          <p><strong>Especie:</strong> {selectedPolygon.Especie1}</p>
          <p><strong>Año de plantación:</strong> {selectedPolygon.Anio_plant}</p>
          <p><strong>Superficie:</strong> {selectedPolygon.Superficie}</p>
          <p><strong>Comuna:</strong> {selectedPolygon.Comuna}</p>
        </div>
      )}
    </div>
  );
};

export default SearchByMap;