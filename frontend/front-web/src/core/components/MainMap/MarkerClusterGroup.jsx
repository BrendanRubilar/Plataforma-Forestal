import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.markercluster';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import Chart from 'chart.js/auto';
import ChartDataLabels from 'chartjs-plugin-datalabels';
Chart.register(ChartDataLabels);

const MarkerClusterer = ({ markers, selectedTreeSpecies }) => {
  const map = useMap();

  useEffect(() => {
    const markerCluster = L.markerClusterGroup();

    markers
      .filter(
        (marker) =>
          selectedTreeSpecies.length === 0 || selectedTreeSpecies.includes(marker.info)
      )
      .forEach((marker) => {
        const leafletMarker = L.marker([marker.lat, marker.lng], { info: marker.info }).bindPopup(marker.info);
        markerCluster.addLayer(leafletMarker);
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
      
        // Seleccionamos el tipo de gráfico según la cantidad de especies
        const chartType = childTreePercentages.length > 3 ? 'bar' : 'doughnut';
        
        // Si es gráfico de barras y hay más de 7 especies, agrupamos las menos representativas en 'Otros'
        let displayData = childTreePercentages;
        if (chartType === 'bar' && childTreePercentages.length > 7) {
          // Ordenamos de mayor a menor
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
      
        new Chart(ctx, {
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
                display: true,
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
                // Se muestran los porcentajes en gráfico de barras solo si hay 7 o menos especies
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
    });

    map.addLayer(markerCluster);

    return () => {
      map.removeLayer(markerCluster);
    };
  }, [map, markers, selectedTreeSpecies]);

  return null;
};

export default MarkerClusterer;