import React from 'react';
import { useParams } from 'react-router-dom';
import TerrainRequest from '../../core/components/AdminPanel/TerrainRequest.jsx'; 
import './terrainview.css';
const TerrainView = () => {
  const { id } = useParams();

  return (
    <div>
      <h2>Detalle Consulta Terreno</h2>
      <TerrainRequest polygonId={id} />
    </div>
  );
};

export default TerrainView;