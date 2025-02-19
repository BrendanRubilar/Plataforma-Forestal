import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import 'leaflet.vectorgrid';
import L from 'leaflet';

const VectorGridStudy = ({ layer_id, url, coordinate }) => {
  const map = useMap();

  useEffect(() => {
    if (coordinate && coordinate.lat && coordinate.lng) {
      map.setView([coordinate.lat, coordinate.lng], 14);
      console.log(layer_id);
    }

    if (!map.getPane('vectorGridPane')) {
      map.createPane('vectorGridPane');
      map.getPane('vectorGridPane').style.zIndex = 650;
    }

    const matchedStyle = {
      weight: 2,
      color: 'blue',
      opacity: 1,
      stroke: true,
    };

    const invisibleStyle = {
      weight: 0,
      opacity: 0,
      fillOpacity: 0,
      interactive: false,
    };

    const vectorGrid = L.vectorGrid.protobuf(url, {
      pane: 'vectorGridPane', 
      getFeatureId: (feature) => feature.properties.Id, 
      vectorTileLayerStyles: {
        biobiocapa: (properties, zoom) => {
          if (properties.Id && properties.Id.toString() === layer_id.toString()) {
            return matchedStyle;
          }
          return invisibleStyle;
        },
      },
      interactive: true,
    });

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

    vectorGrid.on("mouseover", (e) => {
      const featureId = e.layer.properties.Id;
      vectorGrid.setFeatureStyle(featureId, {
        color: "red",
      });
    });
    
    vectorGrid.on("mouseout", (e) => {
      const featureId = e.layer.properties.Id;
      vectorGrid.resetFeatureStyle(featureId);
    });


    vectorGrid.addTo(map);

    return () => {
      map.removeLayer(vectorGrid);
    };
  }, [map, layer_id, url, coordinate]);

  return null;
};

export default VectorGridStudy;