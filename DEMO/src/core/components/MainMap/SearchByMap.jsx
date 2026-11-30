import { useRef, useState, useEffect, useCallback } from "react";
import {
  MapContainer,
  TileLayer,
  FeatureGroup,
  useMapEvents,
  LayersControl,
} from "react-leaflet";
import { EditControl } from "react-leaflet-draw";
import VectorGridLayer from "./VectorGridLayer";
import { useMap } from "react-leaflet";
import MarkerClusterer from "./MarkerClusterGroup";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import L from "leaflet";
import { assetUrl, REGIONS, tileUrl } from "../../../demo/paths";
import "leaflet-draw/dist/leaflet.draw.css";
import "./searchbymap.css";

const treeSpeciesOptions = [
  "Eucalyptus globulus",
  "Eucalyptus nitens",
  "Pinus radiata",
  "Gevuina avellana",
  "Eucalyptus delegatensis",
  "Eucalyptus spp.",
  "Pinus ponderosa",
  "Pinus muricata",
  "Pseudotsuga menziesii",
  "Acacia spp.",
  "Acacia dealbata",
  "Quillaja saponaria",
  "Populus spp.",
  "Eucalyptus híbrido (nitens-globulus)",
  "Eucalyptus regnans",
  "Castanea sativa",
  "Otras especies",
  "Pinus spp.",
  "Eucalyptus viminalis:",
  "Juglans spp.",
  "Nothofagus alpina",
  "Pinus pinaster",
  "Acacia melanoxylon",
  "Robinia pseudoacacia",
  "Quercus spp.",
];

const regionCoordinates = {
  "Arica y Parinacota": [-18.4783, -70.3126],
  Tarapacá: [-20.2133, -70.1482],
  Antofagasta: [-23.65, -70.4],
  Atacama: [-27.37, -70.33],
  Coquimbo: [-29.95, -71.33],
  Valparaíso: [-33.0458, -71.6197],
  Metropolitana: [-33.4489, -70.6693],
  "O'Higgins": [-34.1654, -70.7399],
  Maule: [-35.4267, -71.6554],
  Ñuble: [-36.7226, -72.24],
  Biobío: [-36.8201, -73.0444],
  Araucanía: [-38.7359, -72.5904],
  "Los Ríos": [-39.8196, -73.2452],
  "Los Lagos": [-41.4717, -72.9361],
  Aysén: [-45.5752, -72.0662],
  Magallanes: [-53.1638, -70.9171],
};

const regions = REGIONS.map((region) => ({
  ...region,
  url: tileUrl(region.slug),
  csv: assetUrl(`markers/${region.markerFile}`),
}));

const DEFAULT_REGION = regions.find((region) => region.slug === "biobio");

// Los marcadores se cargan una vez por región y se reutilizan al volver al mapa.
const markerCache = new Map();
const markerRequests = new Map();

function normalizeMarkerData(data) {
  // Formato compacto generado por scripts/prepare_assets.py.
  if (data && Array.isArray(data.species) && Array.isArray(data.points)) {
    return data.points.map(([lat, lng, index]) => ({
      lat,
      lng,
      info: data.species[index] || "Sin información",
    }));
  }

  // Compatibilidad con el formato original (lista de filas).
  if (!Array.isArray(data)) return [];
  return data
    .map((row) => {
      const lat = parseFloat(row.yCoords);
      const lng = parseFloat(row.xCoords);
      if (!isNaN(lat) && !isNaN(lng)) {
        return { lat, lng, info: row.Especie1 };
      }
      return null;
    })
    .filter((marker) => marker !== null);
}

// Definidos fuera de SearchByMap para que no se desmonten/remonten en cada render.
function CustomZoomControl() {
  const map = useMap();

  useEffect(() => {
    const zoomControl = L.control.zoom({
      position: "bottomright",
    });
    map.addControl(zoomControl);

    return () => {
      map.removeControl(zoomControl);
    };
  }, [map]);

  return null;
}

function ZoomHandler({ onZoomEnd }) {
  const onZoomEndRef = useRef(onZoomEnd);
  onZoomEndRef.current = onZoomEnd;
  useMapEvents({
    zoomend: (e) => onZoomEndRef.current(e),
  });
  return null;
}

const SearchByMap = ({ region, setRegion }) => {
  const mapRef = useRef(null);
  const featureGroupRef = useRef(null);
  const [selectedRegions, setSelectedRegions] = useState(
    DEFAULT_REGION ? [DEFAULT_REGION.url] : [],
  );
  const [selectedPolygon, setSelectedPolygon] = useState(null);
  const [markers, setMarkers] = useState({});
  const [zoomLevel, setZoomLevel] = useState(14);
  const [drawnPolygon, setDrawnPolygon] = useState(null);
  const navigate = useNavigate();
  const [selectedTreeSpecies, setSelectedTreeSpecies] = useState([]);
  const [showSpeciesFilter, setShowSpeciesFilter] = useState(false);

  function removeDiacritics(str) {
    return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    if (mapRef.current) {
      const finalRegion = region || "Biobío";
      const foundKey = Object.keys(regionCoordinates).find((key) =>
        removeDiacritics(key)
          .toLowerCase()
          .includes(removeDiacritics(finalRegion).toLowerCase())
      );
      if (foundKey) {
        mapRef.current.setView(regionCoordinates[foundKey], 14, {
          animate: true,
        });
      }
    }
  }, [region]);

  const loadMarkers = (region) => {
    if (markerCache.has(region.name)) {
      const cached = markerCache.get(region.name);
      setMarkers((prev) => (prev[region.name] ? prev : { ...prev, [region.name]: cached }));
      return Promise.resolve();
    }

    if (markerRequests.has(region.name)) return markerRequests.get(region.name);

    const request = fetch(region.csv)
      .then((response) => response.json())
      .then((data) => {
        const regionMarkers = normalizeMarkerData(data);
        markerCache.set(region.name, regionMarkers);
        setMarkers((prev) => ({ ...prev, [region.name]: regionMarkers }));
      })
      .catch((error) => {
        console.error("Error loading JSON:", error);
      })
      .finally(() => {
        markerRequests.delete(region.name);
      });

    markerRequests.set(region.name, request);
    return request;
  };

  // Los marcadores no se muestran en zoom 14, así que se precargan después de
  // que el mapa pinte los tiles. Al alejar el mapa se cargan de inmediato.
  useEffect(() => {
    if (!DEFAULT_REGION) return undefined;

    const timer = setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(() => loadMarkers(DEFAULT_REGION), { timeout: 2500 });
      } else {
        loadMarkers(DEFAULT_REGION);
      }
    }, 900);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleRegionToggle = (region) => {
    const wasSelected = selectedRegions.includes(region.url);
    setSelectedRegions((prevSelected) =>
      prevSelected.includes(region.url)
        ? prevSelected.filter((r) => r !== region.url)
        : [...prevSelected, region.url]
    );
    if (!markers[region.name]) {
      loadMarkers(region);
    }
    if (!wasSelected) {
      mapRef.current?.setView(region.center, 14, { animate: true });
    }
  };

  const handleSelectAll = () => {
    if (selectedRegions.length === regions.length) {
      setSelectedRegions([]);
    } else {
      setSelectedRegions(regions.map((region) => region.url));
      regions.forEach((region, index) => {
        if (!markers[region.name]) {
          // Cargas escalonadas para no bloquear el pintado del mapa.
          setTimeout(() => loadMarkers(region), index * 80);
        }
      });
    }
  };

  const handleTreeSpeciesToggle = (species) => {
    setSelectedTreeSpecies((prevSelected) =>
      prevSelected.includes(species)
        ? prevSelected.filter((s) => s !== species)
        : [...prevSelected, species]
    );
  };

  // Referencia estable: evita que VectorGridLayer se reconstruya en cada render.
  const handlePolygonClick = useCallback((properties) => {
    setSelectedPolygon(properties);
    console.log(properties);
  }, []);

  const debouncedZoom = useRef(null);
  useEffect(() => () => clearTimeout(debouncedZoom.current), []);

  const handleZoomEnd = (e) => {
    const nextZoom = e.target.getZoom();
    // Al alejar el mapa los clusters necesitan los marcadores ya cargados.
    if (nextZoom !== 14) {
      selectedRegions.forEach((url) => {
        const selected = regions.find((item) => item.url === url);
        if (selected) loadMarkers(selected);
      });
    }
    if (debouncedZoom.current) {
      clearTimeout(debouncedZoom.current);
    }
    debouncedZoom.current = setTimeout(() => {
      setZoomLevel(nextZoom);
    }, 200);
  };

  const handleCreated = (e) => {
    const layer = e.layer;
    const geoJson = layer.toGeoJSON();

    const currentGeoJson = geoJson;
    setDrawnPolygon(currentGeoJson);

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      zIndex: 9999,
      resize: true,
      useWorker: false,
    });

    layer.on("click", (e) => {
      const clickedLayer = e.target;
      L.popup()
        .setLatLng(e.latlng)
        .setContent(
          `<button class="btn btn-primary" id="detailsButton">Enviar solicitud</button>`
        )
        .openOn(clickedLayer._map);

      setTimeout(() => {
        const button = document.getElementById("detailsButton");
        if (button) {
          button.addEventListener("click", () => {
            const token = localStorage.getItem("token");

            fetch("http://localhost:8000/submit_polygon", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
              body: JSON.stringify({ polygon: JSON.stringify(currentGeoJson) }),
            })
              .then((response) => response.json())
              .then((data) => {
                console.log("Envío exitoso:", data);
                alert(
                  "Terreno enviado (demo). Puedes revisarlo en el Panel de administración."
                );
              })
              .catch((error) => {
                console.error("Error al enviar el polígono:", error);
              });
          });
        }
      }, 0);
    });

    const changeColor = (layer) => {
      let colorIndex = 0;
      const colors = [
        "#0000FF",
        "#3300FF",
        "#6600FF",
        "#9900FF",
        "#CC00FF",
        "#FF00FF",
        "#FF00CC",
        "#FF0099",
        "#FF0066",
        "#FF0033",
        "#FF0000",
      ];
      const interval = setInterval(() => {
        layer.setStyle({ color: colors[colorIndex] });
        colorIndex = (colorIndex + 1) % colors.length;
      }, 70);
    };

    changeColor(layer);
  };

  return (
    <div className="map-container-2">
      <div className="bar-container">
        <input
          type="text"
          placeholder="Buscar por región..."
          value={region}
          onChange={(e) => setRegion(e.target.value)}
        />
        <button
          className="button"
          onClick={() => setShowSpeciesFilter((prev) => !prev)}
        >
          Filtros
        </button>
      </div>

      {showSpeciesFilter && (
        <div className="species-filter-container">
          <h3>Filtrar por especie</h3>
          {treeSpeciesOptions.map((species) => (
            <label key={species} className="species-checkbox-label">
              <input
                type="checkbox"
                checked={selectedTreeSpecies.includes(species)}
                onChange={() => handleTreeSpeciesToggle(species)}
              />
              <span>{species}</span>
            </label>
          ))}
        </div>
      )}

      <MapContainer
        center={[-36.8201, -73.0444]}
        ref={mapRef}
        zoom={14}
        minZoom={3}
        maxZoom={14}
        style={{ height: "100vh", width: "100%" }}
      >
        <LayersControl position="topright">
          <LayersControl.BaseLayer checked name="Vista ESRI">
            <TileLayer
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              attribution="Tiles © Esri"
            />
          </LayersControl.BaseLayer>
          <LayersControl.BaseLayer name="Vista OpenStreetMap">
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />
          </LayersControl.BaseLayer>
        </LayersControl>

        <CustomZoomControl />
        <ZoomHandler onZoomEnd={handleZoomEnd} />
        {zoomLevel === 14 &&
          selectedRegions.map((url) => (
            <VectorGridLayer
              key={url}
              url={url}
              onPolygonClick={handlePolygonClick}
              selectedTreeSpecies={selectedTreeSpecies}
            />
          ))}
        {regions.map(
          (region) =>
            selectedRegions.includes(region.url) &&
            markers[region.name] &&
            markers[region.name].length > 0 &&
            zoomLevel !== 14 && (
              <MarkerClusterer
                key={region.name}
                markers={markers[region.name]}
                selectedTreeSpecies={selectedTreeSpecies}
              />
            )
        )}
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

      <div className="sidebar">
        <div
          className="title-bar"
          onClick={() => navigate("/")}
          style={{ cursor: "pointer" }}
        >
          <img src={assetUrl("logo.png")} alt="Logo" className="logo" />
          <h1>Forest Trading</h1>
        </div>

        <div className="region-checkbox-container">
          <button className="button" onClick={handleSelectAll}>
            {selectedRegions.length === regions.length
              ? "Desactivar todas las regiones"
              : "Activar todas las regiones"}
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
    </div>
  );
};

export default SearchByMap;
