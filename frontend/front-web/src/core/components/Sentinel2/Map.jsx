import React from "react";
import {
  MapContainer,
  TileLayer,
  WMSTileLayer,
  LayersControl,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

const Sentinel2Map = () => {
  const sentinelWMS =
    "https://services.sentinel-hub.com/ogc/wms/59ade36c-076e-46b0-bf1e-12ffe7dd84a8";
  const ndviExpression = "((nir-red)/(nir%2Bred))";

  const ndviExtraParams = {
    colormap_name: "rplumbo",
    rescale: "-1,1",
    expression: ndviExpression,
    asset_as_band: "True",
  };

  return (
    <MapContainer
      center={[40.0, -3.5]}
      zoom={6}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      <LayersControl position="topright">
        <LayersControl.BaseLayer checked name="Sentinel - True Color">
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
    </MapContainer>
  );
};

export default Sentinel2Map;
