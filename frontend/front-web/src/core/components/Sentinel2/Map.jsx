import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, LayersControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import STACAPI from './STACAPI.jsx';

//PENDIENTE...
const Map = () => {
    const [features, setFeatures] = useState(null);
    const [selectedRasterTileURL, setSelectedRasterTileURL] = useState();
    const titilerAPIURL = 'http://localhost:8001/stac/tiles/';
    const [selectedRasterFeature, setSelectedRasterFeature] = useState(null);

    
    
    useEffect(() => {
        const fetchFeatures = async () => {
            const stacAPI = new STACAPI();
            const params = {
                bounds: [-73.08843, -36.87671, -72.98843, -36.77671],
                start_date: '2019-01-01T00:00:00Z',
                end_date: '2019-12-11T23:59:59Z',
                limit: 1

                
            };
            try {
                const response = await stacAPI.getLastFeature(params);
                console.log('Features:', response.data);
                setFeatures(response.data);
                if (response.data.features.length > 0) {
                    handleNewSelectedFeature(response.data.features[0]);

                }
            } catch (error) {
                console.error('Error fetching features:', error);
            }
        };

        fetchFeatures();
    }, []);

    const handleNewSelectedFeature = (feature) => {
        console.log("Handling new selected feature");
        const featureVisibleURL = `${feature.assets?.visual?.href}`;
        console.log(`${feature.assets?.visual?.href}`);

        const visibleTileLayerURL = `${titilerAPIURL}{z}/{x}/{y}?url=${featureVisibleURL}`;
        setSelectedRasterTileURL(visibleTileLayerURL);

        //console.log(visibleTileLayerURL);

        setSelectedRasterFeature(feature);

    };

    return (
        <div>
            <h1>Sentinel-2 Map</h1>
            <div id="map-container" style={{ width: '100%', height: '500px' }}>
            <MapContainer center={[-36.82672476168679, -73.03840136368389]} zoom={13} style={{ width: '100%', height: '100%' }}>
                    <LayersControl position="bottomright">
                        <LayersControl.Overlay checked name="Capa base">
                            <TileLayer
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            />
                        </LayersControl.Overlay>
                        {selectedRasterFeature && (
                            <LayersControl.Overlay checked name="Sentinel-2">
                                <TileLayer
                                    url={selectedRasterTileURL}
                                    maxNativeZoom={23}
                                    maxZoom={23}
                                    minZoom={0}
                                    tms={false}
                                />
                            </LayersControl.Overlay>
                        )}
                    </LayersControl>
                </MapContainer>

            </div>
        </div>
    );
};

export default Map;