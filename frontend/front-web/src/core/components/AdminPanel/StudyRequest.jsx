import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  LayersControl,
  WMSTileLayer,
} from "react-leaflet";
import VectorGridStudy from "./VectorGridStudy";
import "leaflet/dist/leaflet.css";

const StudyRequest = ({ id }) => {
  const [studyData, setStudyData] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  // Variables para Sentinel-2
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
    if (!id) {
      setLoading(false);
      return;
    }
    fetch(`http://localhost:8000/layer_study_request/${id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al obtener la información del estudio");
        }
        return response.json();
      })
      .then((data) => {
        setStudyData(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching study data:", error);
        setLoading(false);
      });
  }, [id, token]);

  if (loading) return <div>Cargando...</div>;
  if (!studyData)
    return <div>No se encontró información para este estudio.</div>;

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
        <LayersControl position="topright">
          <LayersControl.BaseLayer name="OpenStreetMap" checked>
            <TileLayer
              url="http://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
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
        <Marker position={[coordinate.lat, coordinate.lng]}>
          <Popup>Ubicación del estudio.</Popup>
        </Marker>
        <VectorGridStudy
          layer_id={studyData.layer_id}
          url={studyData.url}
          coordinate={coordinate}
        />
      </MapContainer>
    </div>
  );
};

export default StudyRequest;
