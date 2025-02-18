import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.markercluster';

import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';

const MarkerClusterer = ({ markers, selectedTreeSpecies }) => {
  const map = useMap();

  useEffect(() => {
    const markerCluster = L.markerClusterGroup();

    // Agregamos cada marcador al cluster y asignamos "info" en sus opciones.
    markers
      .filter((marker) => 
        selectedTreeSpecies.length === 0 || selectedTreeSpecies.includes(marker.info)
      )
      .forEach((marker) => {
        const leafletMarker = L.marker([marker.lat, marker.lng], { info: marker.info })
          .bindPopup(marker.info);
        markerCluster.addLayer(leafletMarker);
      });

    // Evento: cuando el mouse pase sobre un clúster.
    markerCluster.on('clustermouseover', function(e) {
      const childMarkers = e.layer.getAllChildMarkers();
      const total = childMarkers.length;
      const treeCounts = {};

      childMarkers.forEach((child) => {
        const info = child.options.info;
        treeCounts[info] = (treeCounts[info] || 0) + 1;
      });

      const childTreePercentages = Object.entries(treeCounts).map(([tree, count]) => ({
        tree,
        percentage: ((count / total) * 100).toFixed(2),
      }));
      const popupContent = childTreePercentages
        .map(({ tree, percentage }) => `<div>${tree}: ${percentage}%</div>`)
        .join('');
      e.layer.bindPopup(popupContent).openPopup();
    });

    // Evento: al salir el mouse, cerramos el popup.
    markerCluster.on('clustermouseout', function(e) {
      e.layer.closePopup();
    });
    
    map.addLayer(markerCluster);

    // Limpieza: remover el cluster cuando se desmonta el componente.
    return () => {
      map.removeLayer(markerCluster);
    };
  }, [map, markers, selectedTreeSpecies]);

  return null;
};

export default MarkerClusterer;