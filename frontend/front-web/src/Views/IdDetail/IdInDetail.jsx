import React, { useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import DetailID from "../../core/components/IdDetail/idDetailBD.jsx";
import "./idindetail.css";
import VectorGridLayerStudy from "../../core/components/AdminPanel/VectorGridStudy.jsx";

import "leaflet.vectorgrid";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  LayersControl,
} from "react-leaflet";
const IdInDetail = () => {
  const { id } = useParams();

  const location = useLocation();
  const { url, polygonId, xCoord, yCoord } = location.state || {};
  console.log(url, polygonId, xCoord, yCoord);

  return (
    <div className="page-main">
      <div className="left-container">
        <h1>ID: {id}</h1>
        <p>Descripción: Este es el texto de descripción del elemento.</p>
        <p>
          Caracteristicas: A continuación se describen las características del
          elemento.
        </p>
        <DetailID id={id} />

        <MapContainer
          center={[xCoord, yCoord]}
          zoom={14}
          minZoom={14}
          maxZoom={14}
          style={{ height: "400px", width: "100%" }}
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
          </LayersControl>

          <Marker position={[yCoord, xCoord]}>
            <Popup>Ubicación del estudio.</Popup>
          </Marker>

          <VectorGridLayerStudy
            url={url}
            layer_id={polygonId}
            coordinate={{ lat: yCoord, lng: xCoord }}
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
