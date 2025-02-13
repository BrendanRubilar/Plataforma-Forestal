import React from 'react';
import { useParams } from 'react-router-dom';
import TerrainRequest from '../../core/components/AdminPanel/TerrainRequest.jsx'; 
import './terrainview.css';

const TerrainView = () => {
  const { id } = useParams();
  const [status, setStatus] = React.useState('En espera');

  const handleStatusChange = (event) => {
    setStatus(event.target.value);
  };

  return (
    <div className="main-containerTerrain">
      <div className="left-menu">
        <div className="menu-container">
          <div className="menu-title">Menú</div>
          <div className="menu-message">Selecciona una opción</div>
          <div className="menu-characteristics">Características</div>

          <label htmlFor="status-select" className="menu-buttons-text">
            Estado de la solicitud:
          </label>
          <select id="status-select" value={status} onChange={handleStatusChange}>
            <option value="En espera">En espera</option>
            <option value="Preparando terreno">Preparando terreno</option>
            <option value="En ejecución">En ejecución</option>
            <option value="Terreno completado">Terreno completado</option>
          </select>
          <div className="menu-buttons">
            <button className="btn btn-primary">Aceptar solicitud</button>
            <button className="btn btn-secondary">Rechazar solicitud</button>
          </div>
          <div className="menu-status">{status}</div>
        </div>
      </div>

      <div className="map-section">
        <TerrainRequest polygonId={id} />
      </div>
    </div>
  );
};

export default TerrainView;