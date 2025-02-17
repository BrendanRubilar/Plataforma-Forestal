import React, { memo, useMemo } from 'react';
import { Marker, Popup } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';


const calculateTreePercentages = (markers) => {
  const totalMarkers = markers.length;
  const treeCounts = markers.reduce((acc, marker) => {
    acc[marker.info] = (acc[marker.info] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(treeCounts).map(([tree, count]) => ({
    tree,
    percentage: ((count / totalMarkers) * 100).toFixed(2),
  }));
};

const MemoizedMarkerClusterGroup = memo(({ markers }) => {
  const treePercentages = useMemo(() => calculateTreePercentages(markers), [markers]);

  const handleClusterMouseOver = (cluster) => {
    const childMarkers = cluster.layer.getAllChildMarkers();
    const childTreePercentages = calculateTreePercentages(childMarkers.map(marker => marker.options));
    const popupContent = childTreePercentages.map(({ tree, percentage }) => (
      `<div>${tree}: ${percentage}%</div>`
    )).join('');
    cluster.layer.bindPopup(popupContent).openPopup();
  };

  return (
    <MarkerClusterGroup
      onMouseOver={handleClusterMouseOver}
      onMouseOut={(cluster) => {
        cluster.layer.closePopup();
      }}
    >
      {markers.map((marker, index) => (
        <Marker key={index} position={[marker.lat, marker.lng]} info={marker.info}>
          <Popup>{marker.info}</Popup>
        </Marker>
      ))}
    </MarkerClusterGroup>
  );
});

export default MemoizedMarkerClusterGroup;

