import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import 'leaflet.vectorgrid';
import L from 'leaflet';

const VectorGridLayer = ({ url, onPolygonClick }) => {
  const map = useMap();

  useEffect(() => {
    const vectorGrid = L.vectorGrid.protobuf(url, {
      vectorTileLayerStyles: {
        Maule: {
          weight: 2,
          color: 'blue',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
        Metropolitana: {
          weight: 2,
          color: 'blue',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
        LosRios: {
          weight: 2,
          color: 'blue',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
        Araucania: {
          weight: 2,
          color: 'blue',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
        Aysen: {
          weight: 2,
          color: 'blue',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
        biobiocapa: {
          weight: 2,
          color: 'black',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
        Coquimbo: {
          weight: 2,
          color: 'blue',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
        LosLagos: {
          weight: 2,
          color: 'blue',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
        Ñuble: {
          weight: 2,
          color: 'blue',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
        Ohiggins: {
          weight: 2,
          color: 'blue',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
        Valparaiso: {
          weight: 2,
          color: 'blue',
          opacity: 1,
          fillColor: 'blue',
          fillOpacity: 1,
          fill: true,
          stroke: true,
        },
      },

      interactive: true,
      clipTiles: false,
      buffer: 256,
      

    });

    vectorGrid.on('click', (e) => {
      console.log(e.layer);
      onPolygonClick(e.layer.properties);
      const { properties } = e.layer;
      const popupContent = `
        <div>
          <h3>Información de plantación</h3>
          <p><strong>Especie:</strong> ${properties.Especie1}</p>
          <p><strong>Año de plantación:</strong> ${properties.Anio_plant}</p>
          <p><strong>Superficie:</strong> ${properties.Superficie}</p>
          <p><strong>Comuna:</strong> ${properties.Comuna}</p>
        </div>
      `;
      L.popup()
        .setLatLng(e.latlng)
        .setContent(popupContent)
        .openOn(map);

    });

    vectorGrid.on('mouseover', (e) => {
      e.layer.setStyle({ color: 'red',fillColor: 'red',fillOpacity: 1,fill: true});
    });

    vectorGrid.on('mouseout', (e) => {
      e.layer.setStyle({ color: 'black',fillColor: 'blue',fillOpacity: 1,fill: true });
    });

    vectorGrid.addTo(map);

    return () => {
      map.removeLayer(vectorGrid);
    };
  }, [map, url,onPolygonClick]);

  return null;
};

export default VectorGridLayer;