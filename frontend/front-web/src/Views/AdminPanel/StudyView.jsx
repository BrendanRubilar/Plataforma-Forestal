import React from 'react';
import { useParams } from 'react-router-dom';
import StudyRequest from '../../core/components/AdminPanel/StudyRequest.jsx';
import './studyview.css';

const StudyView = () => {
  const { id } = useParams();

  const [status, setStatus] = React.useState('En espera');

  const handleStatusChange = (event) => {
    setStatus(event.target.value);
  };

  return (
    <div className="main-containerStudy">
      <div className="left-menu">
        <div className="menu-container">
          <div className="menu-title">Menú</div>
          <div className="menu-message">Selecciona una opción</div>
          <div className="menu-characteristics">Características</div>

          <label htmlFor="status-select" className='menu-buttons-text'>Estado de la solicitud:</label>
          <select id="status-select" value={status} onChange={handleStatusChange}>
            <option value="En espera">En espera</option>
            <option value="Preparando estudio">Preparando estudio</option>
            <option value="Realizando estudio">Realizando estudio</option>
            <option value="Estudio finalizado">Estudio finalizado</option>
          </select>
          <div className="menu-buttons">
            <button className="btn btn-primary">Aceptar solicitud</button>
            <button className="btn btn-secondary">Rechazar solicitud</button>
          </div>
          <div className="menu-status"></div>
        </div>
      </div>
  
      <div className="map-section">
        <StudyRequest id={id} />
      </div>
    </div>
  );
};

export default StudyView;