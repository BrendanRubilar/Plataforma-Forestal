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

    if (!map.getPane('vectorGridPane')) {
      map.createPane('vectorGridPane');
      map.getPane('vectorGridPane').style.zIndex = 650;
    }

    const vectorGrid = L.vectorGrid.protobuf(url, {
      pane: 'vectorGridPane', 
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
          <button class="btn btn-primary" id="detailsButton">Detalles Técnicos</button>
          <button class="btn btn-primary" id="studyButton">Solicitar estudio</button>
        </div>
      `;
      L.popup()
        .setLatLng(e.latlng)
        .setContent(popupContent)
        .openOn(map);
      
        document.getElementById('detailsButton').addEventListener('click', () => {
          // Navega a IdInDetail, pasando en state la url y las coordenadas junto al id
          navigate(`/plantaciones/${properties.Id}`, { 
            state: { 
              url: url,
              polygonId: properties.Id,
              xCoord: properties.xCoords,
              yCoord: properties.yCoords 
            }
          });
        });
        
      document.getElementById('studyButton').addEventListener('click', () => {
        const payload = {
          layer_id: properties.Id.toString(),
          url: url,
          x_coord: properties.xCoords,
          y_coord: properties.yCoords,
        };
        
        const token = localStorage.getItem('token');
        fetch('http://localhost:8000/submit_layer_study_request', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        })
          .then(response => response.json())
          .then(data => {
            console.log('Envío exitoso:', data);
          })
          .catch(error => {
            console.error('Error al enviar la solicitud de estudio:', error);
          });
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