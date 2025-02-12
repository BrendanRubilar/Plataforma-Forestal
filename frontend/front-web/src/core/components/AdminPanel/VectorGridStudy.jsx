import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import 'leaflet.vectorgrid';
import L from 'leaflet';

const VectorGridStudy = ({ layer_id, url, coordinate }) => {
  const map = useMap();

  useEffect(() => {
    // Centra el mapa en la coordenada recibida
    if (coordinate && coordinate.lat && coordinate.lng) {
      map.setView([coordinate.lat, coordinate.lng], 12); // Ajusta el zoom según convenga
      console.log(layer_id);
    }

    // Crea el vectorGrid, incluyendo la función de filtrado en la opción "filter"
    const vectorGrid = L.vectorGrid.protobuf(url, {
      filter: (feature) => {
        return feature.properties &&
               feature.properties.Id &&
               feature.properties.Id.toString() === layer_id.toString();
      },
      biobiocapa: {
        default: {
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

    });

    // (Opcional) Muestra un popup al hacer clic en la figura filtrada
    vectorGrid.on('click', (e) => {
      const { properties } = e.layer;
      const popupContent = `
        <div>
          <h3>Información de estudio</h3>
          <p><strong>ID:</strong> ${properties.Id}</p>
        </div>
      `;
      L.popup()
        .setLatLng(e.latlng)
        .setContent(popupContent)
        .openOn(map);
    });

    vectorGrid.addTo(map);

    return () => {
      map.removeLayer(vectorGrid);
    };
  }, [map, layer_id, url, coordinate]);

  return null;
};

export default VectorGridStudy;