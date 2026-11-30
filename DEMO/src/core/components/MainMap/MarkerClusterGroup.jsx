import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import Chart from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';
Chart.register(ChartDataLabels);

// Los grupos de clusters se construyen una sola vez por lista de marcadores y
// filtro de especies, y se reutilizan al alternar entre zoom 14 y el resto.
const clusterCache = new WeakMap();

function getCachedCluster(markers, selectedTreeSpecies) {
  const filterKey = [...selectedTreeSpecies].sort().join('|');
  const cached = clusterCache.get(markers);
  if (cached && cached.filterKey === filterKey) return cached.group;
  if (cached) cached.group.clearLayers();

  const group = createClusterGroup(markers, selectedTreeSpecies);
  clusterCache.set(markers, { filterKey, group });
  return group;
}

function createClusterGroup(markers, selectedTreeSpecies) {
    // chunkedLoading reparte el clustering en varios frames para no congelar el mapa.
    const markerCluster = L.markerClusterGroup({ chunkedLoading: true });

    const leafletMarkers = [];
    markers.forEach((marker) => {
      if (selectedTreeSpecies.length === 0 || selectedTreeSpecies.includes(marker.info)) {
        leafletMarkers.push(L.marker([marker.lat, marker.lng], { info: marker.info }));
      }
    });
    markerCluster.addLayers(leafletMarkers);

    // El popup de cada marcador se crea al primer clic (no miles por adelantado).
    markerCluster.on('click', function (e) {
      const leafletMarker = e.layer;
      if (leafletMarker instanceof L.Marker && !leafletMarker.getPopup()) {
        leafletMarker.bindPopup(leafletMarker.options.info).openPopup();
      }
    });

    markerCluster.on('clustermouseover', function (e) {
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
        count,
      }));

      const canvasId = 'donutChart-' + new Date().getTime();

      const popupContent = `<div style="width:300px;height:300px;">
      <canvas id="${canvasId}" width="300" height="300"></canvas>
    </div>`;

      e.layer.bindPopup(popupContent).openPopup();
      setTimeout(() => {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
      
        const chartType = childTreePercentages.length > 3 ? 'bar' : 'doughnut';
        
        let displayData = childTreePercentages;
        if (chartType === 'bar' && childTreePercentages.length > 7) {
          const sortedData = [...childTreePercentages].sort((a, b) => b.count - a.count);
          const topSpecies = sortedData.slice(0, 3);
          const others = sortedData.slice(3);
          const othersCount = others.reduce((acc, cur) => acc + cur.count, 0);
          const othersPercentage = ((othersCount / total) * 100).toFixed(2);
          displayData = [
            ...topSpecies,
            { tree: 'Otros', percentage: othersPercentage, count: othersCount },
          ];
        }
      
        if (e.layer._donutChart) e.layer._donutChart.destroy();
        e.layer._donutChart = new Chart(ctx, {
          type: chartType,
          data: {
            labels: displayData.map(({ tree }) => tree),
            datasets: [
              {
                data: displayData.map(({ count }) => count),
                backgroundColor: [
                  '#FF6384',
                  '#36A2EB',
                  '#FFCE56',
                  '#4BC0C0',
                  '#9966FF',
                  '#FF9F40',
                 
                  '#8A89A6',
                ],
              },
            ],
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: chartType === 'bar' ? false : true,
                position: 'bottom',
                labels: {
                  boxWidth: 12,
                  font: { size: 12 },
                },
              },
              datalabels: {
                color: chartType === 'bar' ? 'black' : 'white',
                font: {
                  weight: 'bold',
                  size: 12,
                },
                formatter: (value, ctx) => {
                  const percentage = displayData[ctx.dataIndex].percentage;
                  return percentage + '%';
                },
                display: function(ctx) {
             
                  return true;
                },
              },
            },
          },
        });
      }, 50);
    });

    markerCluster.on('clustermouseout', function (e) {
      e.layer.closePopup();
      if (e.layer._donutChart) {
        e.layer._donutChart.destroy();
        e.layer._donutChart = null;
      }
    });

    return markerCluster;
}

const MarkerClusterer = ({ markers, selectedTreeSpecies }) => {
  const map = useMap();

  useEffect(() => {
    const markerCluster = getCachedCluster(markers, selectedTreeSpecies);
    map.addLayer(markerCluster);

    return () => {
      map.removeLayer(markerCluster);
    };
  }, [map, markers, selectedTreeSpecies]);

  return null;
};

export default MarkerClusterer;