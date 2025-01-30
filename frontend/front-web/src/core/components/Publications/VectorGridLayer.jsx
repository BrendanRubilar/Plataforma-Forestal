import { useEffect,useState } from 'react';
import { useMap } from 'react-leaflet';
import 'leaflet.vectorgrid';

const VectorGridLayer = ({ url }) => {
  const map = useMap();
  const [layer, setLayer] = useState(null);

  useEffect(() => {
    const vectorGrid = L.vectorGrid.protobuf(url, {
      vectorTileLayerStyles: {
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

    vectorGrid.on('load', () => {
      onLoad();
    });

    vectorGrid.on('click', (e) => {
      alert(`Propiedades: ${JSON.stringify(e.layer.properties)}`);
    });

    vectorGrid.on('mouseover', (e) => {
      e.layer.setStyle({ color: 'red' });
    });

    vectorGrid.on('mouseout', (e) => {
      e.layer.setStyle({ color: 'blue' });
    });

    vectorGrid.addTo(map);

    return () => {
      map.removeLayer(vectorGrid);
    };
  }, [map, url]);

  return null;
};

export default VectorGridLayer;