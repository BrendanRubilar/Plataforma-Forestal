import { useEffect} from 'react';
import { useMap } from 'react-leaflet';
import 'leaflet.vectorgrid';
import L from 'leaflet';
import { useNavigate } from 'react-router-dom';

const VectorGridLayer = ({ url, onPolygonClick }) => {
  const map = useMap();
  const navigate = useNavigate();
  

  const handleNavigate = (id) => {
    navigate(`/plantaciones/${id}`);
  };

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

      const sendPolygonToPostgrest = (polygon) => {
        const token = localStorage.getItem('token');
        fetch('http://localhost:8000/submit_polygon_study_request', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ polygon }) // Enviamos el GeoJSON directamente
        })
          .then(response => response.json())
          .then(data => {
            console.log('Envío exitoso:', data);
          })
          .catch(error => {
            console.error('Error al enviar el polígono:', error);
          });
      };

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
            <button class="btn btn-primary" id="detailsButton">Detalles Técnicos</button>
            <button class="btn btn-primary" id="studyButton">Solicitar estudio</button>
          </div>
        `;
        L.popup()
          .setLatLng(e.latlng)
          .setContent(popupContent)
          .openOn(map);
      
        // Evento para "Detalles Técnicos"
        document.getElementById('detailsButton').addEventListener('click', () => {
          handleNavigate(properties.Id);
        });
      
        // Evento para "Solicitar estudio"
        document.getElementById('studyButton').addEventListener('click', () => {
          // Se extrae el GeoJSON del layer y se envía la solicitud
          const geoJson = JSON.stringify(e.layer.toGeoJSON());
          sendPolygonToPostgrest(geoJson);
        });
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