import React, { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import DetailID from "../../core/components/IdDetail/idDetailBD.jsx";
import "./idindetail.css";
import VectorGridLayerStudy from "../../core/components/AdminPanel/VectorGridStudy.jsx";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  LayersControl,
} from "react-leaflet";
import { WMSTileLayer } from "react-leaflet";
import { tileUrl } from "../../demo/paths.js";

const IdInDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const { url, polygonId, xCoord, yCoord } = location.state || {};
  const polygonUrl = url || tileUrl("biobio");
  const polygonIdValue = polygonId || id;
  const mapCenter =
    Number.isFinite(Number(yCoord)) && Number.isFinite(Number(xCoord))
      ? [Number(yCoord), Number(xCoord)]
      : [-36.8375, -73.0506];
  console.log(url, polygonId, xCoord, yCoord);

  const token = localStorage.getItem("token");

  const [acceptedData, setAcceptedData] = useState(null);
  const [error, setError] = useState(null);

  const sentinelWMS = "https://services.sentinel-hub.com/ogc/wms/59ade36c-076e-46b0-bf1e-12ffe7dd84a8";
  const ndviExpression = "((nir-red)/(nir+red))";
  const ndviExtraParams = {
    colormap_name: "rplumbo",
    rescale: "-1,1",
    expression: ndviExpression,
    asset_as_band: "True",
  };

  useEffect(() => {
    const fetchAcceptedData = async () => {
      try {
        const response = await fetch(`http://localhost:8000/accepted_layer_study_request/by_layer/${id}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const data = await response.json();
        setAcceptedData(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchAcceptedData();
  }, [id, token]);

  return (
    <div className="page-main">
      <div className="left-container">
        <h1>ID: {id}</h1>
        <p>Descripción: Este es el texto de descripción del elemento.</p>
        <p>
          Características: A continuación se describen las características del
          elemento.
        </p>

        {acceptedData && (
          <div>
            <p>
              <strong>Profesional encargado:</strong> {acceptedData.professional_encargado}
            </p>
            <p>
              <strong>Fecha de estudio:</strong> {acceptedData.fecha_realizacion_estudio}
            </p>
          </div>
        )}

        {error && <p>Error: {error}</p>}

        <DetailID id={id} />

        <MapContainer
          center={mapCenter}
          zoom={14}
          minZoom={14}
          maxZoom={14}
          style={{ height: "400px", width: "100%" }}
        >
          <LayersControl position="topright">
            <LayersControl.BaseLayer name="OpenStreetMap" checked>
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
              />
            </LayersControl.BaseLayer>
            <LayersControl.BaseLayer name="ESRI World Imagery">
              <TileLayer
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                attribution="Tiles &copy; Esri, etc."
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

          <Marker position={mapCenter}>
            <Popup>Ubicación del estudio.</Popup>
          </Marker>

          <VectorGridLayerStudy
            url={polygonUrl}
            layer_id={polygonIdValue}
            coordinate={{ lat: mapCenter[0], lng: mapCenter[1] }}
          />
        </MapContainer>
      </div>

      <div className="right-container">
        <h1>Archivos</h1>
        <div className="archivos-list">
          <div className="archivo-item">
            <span className="archivo-icon">🗎</span>
            <span className="archivo-text">Archivo 1</span>
            <button className="archivo-download">Descargar</button>
          </div>
          <div className="archivo-item">
            <span className="archivo-icon">🗎</span>
            <span className="archivo-text">Archivo 2</span>
            <button className="archivo-download">Descargar</button>
          </div>
          <div className="archivo-item">
            <span className="archivo-icon">🗎</span>
            <span className="archivo-text">Archivo 3</span>
            <button className="archivo-download">Descargar</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdInDetail;