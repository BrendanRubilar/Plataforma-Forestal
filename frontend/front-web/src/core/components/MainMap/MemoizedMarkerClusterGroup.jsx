import React, { memo } from 'react';
import { Marker, Popup } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';


const MemoizedMarkerClusterGroup = memo(({ markers }) => (
  <MarkerClusterGroup>
    {markers.map((marker, index) => (
      <Marker key={index} position={[marker.lat, marker.lng]}>
        <Popup>{marker.info}</Popup>
      </Marker>
    ))}
  </MarkerClusterGroup>
));

export default MemoizedMarkerClusterGroup;