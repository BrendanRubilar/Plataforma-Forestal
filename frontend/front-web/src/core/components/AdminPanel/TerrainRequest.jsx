import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  useMap,
  WMSTileLayer,
  LayersControl,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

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

  const sentinelWMS =
    "https://services.sentinel-hub.com/ogc/wms/59ade36c-076e-46b0-bf1e-12ffe7dd84a8";
  const ndviExpression = "((nir-red)/(nir%2Bred))";
  const ndviExtraParams = {
    colormap_name: "rplumbo",
    rescale: "-1,1",
    expression: ndviExpression,
    asset_as_band: "True",
  };

  useEffect(() => {
    if (!polygonId) return;

    fetch(`http://localhost:8000/polygon_submissions/${polygonId}`)
      .then((response) => response.json())
      .then((data) => {
        if (data && data.polygon) {
          let polygon = data.polygon;
          if (typeof polygon === "string") {
            try {
              polygon = JSON.parse(polygon);
            } catch (err) {
              console.error("Error parsing polygon GeoJSON:", err);
              return;
            }
          }
          setPolygonSubmission({ ...data, polygon });
        } else {
          console.error("Polygon data not found:", data);
        }
      })
      .catch((error) => console.error("Error fetching polygon:", error));
  }, [polygonId]);

  if (!polygonSubmission) return <div>Loading...</div>;
  return (
    <div>
    <h2>Solicitud de terreno</h2>

    <MapContainer
      style={{ height: "100vh", width: "100%" }}
      center={[0, 0]}
      zoom={13}
    >
      <LayersControl position="topright">
        <LayersControl.BaseLayer checked name="OpenStreetMap">
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
        </LayersControl.BaseLayer>
        <LayersControl.BaseLayer name="ESRI World Imagery">
          <TileLayer
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            attribution="Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
          />
        </LayersControl.BaseLayer>
        <LayersControl.BaseLayer name="Sentinel - True Color">
          <WMSTileLayer
            url={sentinelWMS}
            layers="TRUE_COLOR"
            format="image/png"
            transparent={true}
            version="1.3.0"
            attribution="Sentinel-2 - Sentinel Hub"
          />
        </LayersControl.BaseLayer>
        <LayersControl.BaseLayer name="Sentinel - NDVI">
          <WMSTileLayer
            url={sentinelWMS}
            layers="NDVI"
            format="image/png"
            transparent={true}
            version="1.3.0"
            attribution="Sentinel-2 NDVI - Sentinel Hub"
            {...ndviExtraParams}
          />
        </LayersControl.BaseLayer>
      </LayersControl>
      <GeoJSON data={polygonSubmission.polygon} />
      <FitBounds geojson={polygonSubmission.polygon} />
    </MapContainer>
    </div>
  );
};

export default PolygonMap;
